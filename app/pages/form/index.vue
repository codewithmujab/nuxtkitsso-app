<script setup lang="ts">
import { ref, watch } from 'vue';

// --- 1. STATE & LOGIC FORM (INPUT) ---

const formData = ref({
  schoolName: '',
  picName: '',
  picPhone: '',
  pricePerStudent: 0,
  executionType: 'kerjasama', // [BARU] Default: Kerjasama
  mouFile: null as File | null // [BARU] Penampung File
})

const tryoutCount = ref<number>(1)
const fileInputRef = ref<HTMLInputElement | null>(null) // Referensi ke elemen input file untuk reset

const formDetails = ref([
  { subject: '', grade: '', date: '', quota: 0 }
])

watch(tryoutCount, (newVal) => {
  if (newVal < 1) { tryoutCount.value = 1; return; }
  const currentLength = formDetails.value.length;
  if (newVal > currentLength) {
    for (let i = 0; i < newVal - currentLength; i++) {
      formDetails.value.push({ subject: '', grade: '', date: '', quota: 0 })
    }
  } else if (newVal < currentLength) {
    formDetails.value = formDetails.value.slice(0, newVal)
  }
})

// [BARU] Handler saat file dipilih
const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    formData.value.mouFile = target.files[0];
  }
}

// --- 2. STATE & LOGIC DATABASE LOKAL (OUTPUT) ---

const submissionsList = ref<any[]>([])
const today = new Date();
today.setHours(0,0,0,0);

const submitForm = () => {
  if (!formData.value.schoolName || !formData.value.picName) {
    alert("Harap lengkapi Nama Sekolah dan PIC!"); return;
  }

  // [BARU] Validasi MoU jika Mandiri
  if (formData.value.executionType === 'mandiri' && !formData.value.mouFile) {
    alert("Untuk pelaksanaan Mandiri, WAJIB upload file MoU!"); return;
  }

  const uniqueId = Date.now();
  const totalQuota = formDetails.value.reduce((acc, curr) => acc + (curr.quota || 0), 0);

  // [BARU] Generate URL Lokal untuk File MoU agar bisa dipreview
  const mouUrl = formData.value.mouFile ? URL.createObjectURL(formData.value.mouFile) : null;
  const mouName = formData.value.mouFile ? formData.value.mouFile.name : '-';

  const newSubmission = {
    id: uniqueId,
    schoolName: formData.value.schoolName,
    picName: formData.value.picName,
    picPhone: formData.value.picPhone,
    pricePerStudent: formData.value.pricePerStudent,
    totalEstBill: totalQuota * formData.value.pricePerStudent,
    
    // [BARU] Simpan Data Pelaksanaan & File
    executionType: formData.value.executionType,
    mouLink: mouUrl, 
    mouFileName: mouName,

    approvals: { manager: false, mbx: false, education: false, finance: false },

    details: formDetails.value.map((item, index) => {
        const itemDate = new Date(item.date);
        itemDate.setHours(0,0,0,0);
        const isDone = itemDate < today;
        return {
            ...item,
            cbtLink: `https://cbt.sikocloud.com/ujian/${uniqueId}-${index}`,
            masterLink: `https://drive.google.com/soal/${uniqueId}-${index}`,
            resultLink: isDone ? `https://sikocloud.com/hasil/pdf/${uniqueId}-${index}` : null 
        }
    }),
    submittedAt: new Date()
  }

  submissionsList.value.unshift(newSubmission)
  resetForm();
  alert('Data disimpan! Cek file MoU di tabel monitoring.');
}

const resetForm = () => {
  formData.value = { 
    schoolName: '', picName: '', picPhone: '', pricePerStudent: 0, 
    executionType: 'kerjasama', mouFile: null 
  };
  tryoutCount.value = 1;
  formDetails.value = [{ subject: '', grade: '', date: '', quota: 0 }];
  // Reset input file fisik di HTML
  if (fileInputRef.value) fileInputRef.value.value = '';
}

const toggleApproval = (submission: any, role: string) => {
    submission.approvals[role] = !submission.approvals[role];
}

// --- 3. HELPER FUNCTIONS ---

const formatDate = (dateString: string) => {
  if(!dateString) return "-";
  return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
}

const getStatus = (dateString: string) => {
  if(!dateString) return { label: 'Belum', class: 'bg-slate-100 text-slate-500' };
  const targetDate = new Date(dateString);
  targetDate.setHours(0,0,0,0);
  if (targetDate < today) return { label: 'Selesai', class: 'bg-emerald-100 text-emerald-700 ring-emerald-600/20' };
  return { label: 'Menunggu', class: 'bg-amber-100 text-amber-700 ring-amber-600/20' };
}

const calculateTotal = (details: any[]) => details.reduce((acc, curr) => acc + (curr.quota || 0), 0);
</script>

<template>
  <div class="min-h-screen bg-slate-100 pb-20 font-sans">
    
    <div class="max-w-4xl mx-auto pt-8">
      <div class="bg-white shadow-lg rounded-xl overflow-hidden mb-12 border-t-4 border-indigo-600">
        <div class="p-6 bg-slate-50 border-b flex justify-between items-center">
            <h1 class="text-xl font-bold text-slate-800">Form Pengajuan Kerjasama</h1>
            <span class="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">New Request</span>
        </div>

        <div class="p-8 space-y-8">
          
          <section class="bg-blue-50 p-4 rounded-lg border border-blue-100">
             <h2 class="text-sm font-bold text-blue-800 uppercase tracking-wider mb-3">1. Metode Pelaksanaan</h2>
             <div class="flex gap-4">
                <label class="flex items-center gap-2 cursor-pointer">
                    <input type="radio" v-model="formData.executionType" value="kerjasama" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500">
                    <span class="font-medium text-slate-700">Kerjasama Full (Tim Kami)</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input type="radio" v-model="formData.executionType" value="mandiri" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500">
                    <span class="font-medium text-slate-700">Mandiri (Sekolah Swakelola)</span>
                </label>
             </div>

             <div v-if="formData.executionType === 'mandiri'" class="mt-4 pt-4 border-t border-blue-200 animate-fade-in-up">
                <label class="block text-sm font-bold text-slate-700 mb-1">Upload Dokumen MoU / Perjanjian (Wajib)</label>
                <input ref="fileInputRef" @change="handleFileUpload" type="file" accept=".pdf,.jpg,.jpeg,.png" 
                    class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
                <p class="text-xs text-slate-500 mt-1">Format: PDF atau Gambar. Maks 5MB.</p>
             </div>
          </section>

          <section>
            <h2 class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">2. Data Sekolah & Keuangan</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Nama Sekolah</label>
                <input v-model="formData.schoolName" type="text" class="w-full rounded-md border-slate-300 border p-2 focus:ring-indigo-500" placeholder="Contoh: SMA Negeri 13 Jakarta">
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Nama PIC</label>
                <input v-model="formData.picName" type="text" class="w-full rounded-md border-slate-300 border p-2 focus:ring-indigo-500" placeholder="Nama Penanggung Jawab">
              </div>
              <div class="md:col-span-2">
                 <label class="block text-sm font-medium text-slate-700 mb-1">Harga Tryout Per Siswa</label>
                 <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span class="text-slate-500 sm:text-sm">Rp</span></div>
                    <input v-model.number="formData.pricePerStudent" type="number" class="w-full rounded-md border-slate-300 border p-2 pl-10 focus:ring-indigo-500" placeholder="0">
                 </div>
                 <p class="text-xs text-slate-500 mt-1">*Harga ini akan dikalikan dengan total kuota siswa.</p>
              </div>
            </div>
          </section>

          <section class="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
            <label class="block text-base font-semibold text-indigo-900 mb-2">Jumlah Sesi Tryout</label>
            <div class="flex items-center space-x-4">
              <input v-model.number="tryoutCount" type="number" min="1" class="w-24 text-center text-lg font-bold rounded-md border-indigo-300 border p-2">
            </div>
          </section>

          <section>
            <h2 class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">3. Detail Tanggal</h2>
            <div class="space-y-4">
              <div v-for="(item, index) in formDetails" :key="index" class="relative bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                <div class="absolute -top-3 -left-3 bg-indigo-600 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-sm">{{ index + 1 }}</div>
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
                  <div><label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Mapel</label><input v-model="item.subject" type="text" class="w-full rounded border-slate-300 text-sm border p-2"></div>
                  <div><label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Kelas</label><select v-model="item.grade" class="w-full rounded border-slate-300 text-sm border p-2"><option value="">Pilih</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></div>
                  <div><label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Tanggal</label><input v-model="item.date" type="date" class="w-full rounded border-slate-300 text-sm border p-2"></div>
                  <div><label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Kuota</label><input v-model.number="item.quota" type="number" class="w-full rounded border-slate-300 text-sm border p-2"></div>
                </div>
              </div>
            </div>
          </section>

          <div class="pt-6 border-t">
            <button @click="submitForm" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg shadow transition-all transform active:scale-95">
              + SIMPAN PENGAJUAN
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-5xl mx-auto space-y-12 px-4">
      
      <div v-if="submissionsList.length === 0" class="text-center text-slate-400 py-10 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50">
        <p>Belum ada data pengajuan.</p>
      </div>

      <div v-for="(sub, subIndex) in submissionsList" :key="sub.id" class="animate-fade-in-up bg-white rounded-xl shadow-md overflow-hidden border border-slate-200">
        
        <div class="p-6 border-b border-slate-100 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <div class="flex items-center gap-3">
                    <span class="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">#{{ submissionsList.length - subIndex }}</span>
                    <h2 class="text-xl font-bold text-slate-800">{{ sub.schoolName }}</h2>
                    <span v-if="sub.executionType === 'mandiri'" class="bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold px-2 py-1 rounded">MANDIRI</span>
                    <span v-else class="bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold px-2 py-1 rounded">KERJASAMA</span>
                </div>
                <div class="text-sm text-slate-500 mt-1 flex flex-wrap gap-4 items-center">
                    <span>👤 PIC: <span class="font-medium text-slate-700">{{ sub.picName }}</span></span>
                    <span>📅 Input: {{ formatDate(sub.submittedAt) }}</span>
                    
                    <a v-if="sub.mouLink" :href="sub.mouLink" target="_blank" class="flex items-center gap-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold px-2 py-1 rounded transition-colors" title="Klik untuk lihat file">
                        📄 Lihat File MoU
                    </a>
                </div>
            </div>
            
            <div class="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm text-right">
                <p class="text-xs text-slate-500 uppercase font-bold tracking-wider">Estimasi Tagihan</p>
                <div class="flex items-baseline justify-end gap-1">
                    <span class="text-lg font-bold text-emerald-600">{{ formatRupiah(sub.totalEstBill) }}</span>
                </div>
                <p class="text-[10px] text-slate-400">({{ calculateTotal(sub.details) }} Siswa × {{ formatRupiah(sub.pricePerStudent) }})</p>
            </div>
        </div>

        <div class="bg-white px-6 py-4 border-b border-slate-100">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">Status Persetujuan</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button @click="toggleApproval(sub, 'manager')" class="flex items-center justify-between px-3 py-2 rounded border transition-all" :class="sub.approvals.manager ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'">
                    <span class="text-xs font-bold">1. Manajer</span>
                    <span v-if="sub.approvals.manager">✅</span><span v-else>⏳</span>
                </button>
                <button @click="toggleApproval(sub, 'mbx')" class="flex items-center justify-between px-3 py-2 rounded border transition-all" :class="sub.approvals.mbx ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'">
                    <span class="text-xs font-bold">2. Dept. MBX</span>
                    <span v-if="sub.approvals.mbx">✅</span><span v-else>⏳</span>
                </button>
                <button @click="toggleApproval(sub, 'education')" class="flex items-center justify-between px-3 py-2 rounded border transition-all" :class="sub.approvals.education ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'">
                    <span class="text-xs font-bold">3. Pendidikan</span>
                    <span v-if="sub.approvals.education">✅</span><span v-else>⏳</span>
                </button>
                <button @click="toggleApproval(sub, 'finance')" class="flex items-center justify-between px-3 py-2 rounded border transition-all" :class="sub.approvals.finance ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'">
                    <span class="text-xs font-bold">4. Keuangan</span>
                    <span v-if="sub.approvals.finance">✅</span><span v-else>⏳</span>
                </button>
            </div>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-slate-200">
            <thead class="bg-slate-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Mapel / Kls</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Tgl & Kuota</th>
                <th class="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/3">Progress</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 bg-white">
              <tr v-for="(detail, detIndex) in sub.details" :key="detIndex" class="hover:bg-slate-50">
                <td class="px-6 py-4">
                    <div class="text-sm font-semibold text-slate-800 capitalize">{{ detail.subject || '-' }}</div>
                    <div class="text-xs text-slate-500">Kelas {{ detail.grade || '?' }}</div>
                </td>
                <td class="px-6 py-4 text-sm text-slate-600">
                    <div>{{ formatDate(detail.date) }}</div>
                    <div class="text-xs font-bold bg-slate-100 px-1 rounded inline-block mt-1">{{ detail.quota }} Peserta</div>
                </td>
                <td class="px-6 py-4 text-center">
                  <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ring-1 ring-inset" :class="getStatus(detail.date).class">
                    {{ getStatus(detail.date).label }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex flex-col gap-1.5">
                    <a :href="detail.cbtLink" target="_blank" class="text-xs font-medium text-blue-600 hover:underline flex items-center gap-1">🔗 Link CBT</a>
                    <a :href="detail.masterLink" target="_blank" class="text-xs font-medium text-slate-600 hover:underline flex items-center gap-1">📄 Master Soal</a>
                    <a v-if="detail.resultLink" :href="detail.resultLink" target="_blank" class="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">⬇️ Download Hasil</a>
                    <span v-else class="text-xs text-slate-300 italic">(Hasil belum tersedia)</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
      </div> 
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in-up { animation: fadeInUp 0.5s ease-out; }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
</style>