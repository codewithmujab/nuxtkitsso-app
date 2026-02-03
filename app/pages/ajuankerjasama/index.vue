<script setup lang="ts">
import { ref, watch, reactive, computed } from 'vue';

// --- 1. TYPE DEFINITIONS (Agar Type Safe) ---
interface TryoutDetail {
  subject: string;
  grade: string;
  date: string;
  quota: number;
}

interface ApprovalStatus {
  manager: boolean;
  mbx: boolean;
  education: boolean;
  finance: boolean;
}

interface Submission {
  id: number;
  schoolName: string;
  picName: string;
  picPhone: string;
  pricePerStudent: number;
  totalEstBill: number;
  executionType: 'kerjasama' | 'mandiri';
  mouLink: string | null;
  mouFileName: string;
  approvals: ApprovalStatus;
  details: (TryoutDetail & { cbtLink: string; masterLink: string; resultLink: string | null })[];
  submittedAt: Date;
}

// --- 2. STATE FORM ---
const formData = reactive({
  schoolName: '',
  picName: '',
  picPhone: '',
  pricePerStudent: 0,
  executionType: 'kerjasama' as 'kerjasama' | 'mandiri',
  mouFile: null as File | null
});

const tryoutCount = ref<number>(1);
const fileInputRef = ref<HTMLInputElement | null>(null);

const formDetails = ref<TryoutDetail[]>([
  { subject: '', grade: '', date: '', quota: 0 }
]);

// Watcher untuk menambah/mengurangi baris formulir
watch(tryoutCount, (newVal) => {
  if (newVal < 1) { tryoutCount.value = 1; return; }
  const currentLength = formDetails.value.length;
  
  if (newVal > currentLength) {
    for (let i = 0; i < newVal - currentLength; i++) {
      formDetails.value.push({ subject: '', grade: '', date: '', quota: 0 });
    }
  } else if (newVal < currentLength) {
    formDetails.value = formDetails.value.slice(0, newVal);
  }
});

// Handler Upload File
const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    formData.mouFile = target.files[0];
  }
};

// --- 3. STATE DATABASE LOKAL ---
const submissionsList = ref<Submission[]>([]);
const today = new Date();
today.setHours(0, 0, 0, 0);

const submitForm = () => {
  // Validasi Dasar
  if (!formData.schoolName || !formData.picName) {
    alert("Mohon lengkapi Nama Sekolah dan PIC.");
    return;
  }

  // Validasi MoU
  if (formData.executionType === 'mandiri' && !formData.mouFile) {
    alert("Wajib upload MoU untuk pelaksanaan Mandiri.");
    return;
  }

  const uniqueId = Date.now();
  const totalQuota = formDetails.value.reduce((acc, curr) => acc + (curr.quota || 0), 0);

  // Preview URL (Untuk demo client-side)
  const mouUrl = formData.mouFile ? URL.createObjectURL(formData.mouFile) : null;
  const mouName = formData.mouFile ? formData.mouFile.name : '-';

  const newSubmission: Submission = {
    id: uniqueId,
    schoolName: formData.schoolName,
    picName: formData.picName,
    picPhone: formData.picPhone,
    pricePerStudent: formData.pricePerStudent,
    totalEstBill: totalQuota * formData.pricePerStudent,
    executionType: formData.executionType,
    mouLink: mouUrl,
    mouFileName: mouName,
    approvals: { manager: false, mbx: false, education: false, finance: false },
    details: formDetails.value.map((item, index) => {
      const itemDate = item.date ? new Date(item.date) : new Date();
      itemDate.setHours(0, 0, 0, 0);
      const isDone = itemDate < today;

      return {
        ...item,
        cbtLink: `https://cbt.sikocloud.com/ujian/${uniqueId}-${index + 1}`,
        masterLink: `https://drive.google.com/soal/${uniqueId}-${index + 1}`,
        resultLink: isDone ? `https://sikocloud.com/hasil/${uniqueId}-${index + 1}.pdf` : null
      };
    }),
    submittedAt: new Date()
  };

  submissionsList.value.unshift(newSubmission);
  resetForm();
  alert('Pengajuan berhasil disimpan!');
};

const resetForm = () => {
  Object.assign(formData, {
    schoolName: '', picName: '', picPhone: '', pricePerStudent: 0,
    executionType: 'kerjasama', mouFile: null
  });
  tryoutCount.value = 1;
  formDetails.value = [{ subject: '', grade: '', date: '', quota: 0 }];
  if (fileInputRef.value) fileInputRef.value.value = '';
};

const toggleApproval = (submission: Submission, role: keyof ApprovalStatus) => {
  submission.approvals[role] = !submission.approvals[role];
};

// --- 4. HELPER FUNCTIONS ---
const formatDate = (dateString: string | Date) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

const getStatus = (dateString: string) => {
  if (!dateString) return { label: 'Jadwal Belum Ada', class: 'bg-slate-100 text-slate-500 border-slate-200' };
  const targetDate = new Date(dateString);
  targetDate.setHours(0, 0, 0, 0);
  
  if (targetDate < today) {
    return { label: 'Selesai', class: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-600/10' };
  }
  return { label: 'Menunggu Pelaksanaan', class: 'bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-600/10' };
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 font-sans pb-24">
    
    <div class="bg-indigo-700 pb-20 pt-10">
      <div class="max-w-4xl mx-auto px-4">
        <h1 class="text-2xl md:text-3xl font-bold text-white">Portal Kerjasama Sekolah</h1>
        <p class="text-indigo-200 mt-2">Formulir pengajuan Tryout & Ujian Sekolah Berbasis Komputer.</p>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 -mt-12">
      
      <div class="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200 mb-12">
        <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
           <h2 class="text-lg font-bold text-slate-800 flex items-center gap-2">
             📝 Form Pengajuan Baru
           </h2>
        </div>

        <div class="p-6 md:p-8 space-y-8">
          
          <section>
             <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">1. Metode Pelaksanaan</h3>
             <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label class="cursor-pointer relative">
                   <input type="radio" v-model="formData.executionType" value="kerjasama" class="peer sr-only">
                   <div class="p-4 rounded-xl border-2 border-slate-200 hover:border-indigo-300 peer-checked:border-indigo-600 peer-checked:bg-indigo-50 transition-all">
                      <div class="font-bold text-slate-800 peer-checked:text-indigo-700">Kerjasama Full</div>
                      <div class="text-xs text-slate-500 mt-1">Tim kami menangani teknis & soal sepenuhnya.</div>
                   </div>
                </label>

                <label class="cursor-pointer relative">
                   <input type="radio" v-model="formData.executionType" value="mandiri" class="peer sr-only">
                   <div class="p-4 rounded-xl border-2 border-slate-200 hover:border-purple-300 peer-checked:border-purple-600 peer-checked:bg-purple-50 transition-all">
                      <div class="font-bold text-slate-800 peer-checked:text-purple-700">Mandiri (Swakelola)</div>
                      <div class="text-xs text-slate-500 mt-1">Sekolah mengelola teknis, kami support sistem.</div>
                   </div>
                </label>
             </div>

             <div v-if="formData.executionType === 'mandiri'" class="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-100 animate-fade-in-up">
                <label class="block text-sm font-bold text-purple-900 mb-2">Upload Dokumen MoU <span class="text-red-500">*</span></label>
                <div class="flex items-center gap-3">
                   <input ref="fileInputRef" @change="handleFileUpload" type="file" accept=".pdf,.jpg,.png" 
                     class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-purple-600 file:text-white hover:file:bg-purple-700 transition cursor-pointer bg-white rounded-lg border border-purple-200"/>
                </div>
                <p class="text-[10px] text-purple-600 mt-2">Format: PDF/Gambar. Wajib diisi untuk tipe Mandiri.</p>
             </div>
          </section>

          <hr class="border-slate-100">

          <section>
             <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">2. Data Sekolah & Biaya</h3>
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label class="block text-sm font-semibold text-slate-700 mb-1">Nama Sekolah <span class="text-red-500">*</span></label>
                   <input v-model="formData.schoolName" type="text" class="w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm" placeholder="Nama Sekolah Lengkap">
                </div>
                <div>
                   <label class="block text-sm font-semibold text-slate-700 mb-1">Nama PIC <span class="text-red-500">*</span></label>
                   <input v-model="formData.picName" type="text" class="w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm" placeholder="Nama Guru / Penanggung Jawab">
                </div>
                <div>
                    <label class="block text-sm font-semibold text-slate-700 mb-1">Nomor WhatsApp PIC</label>
                    <input v-model="formData.picPhone" type="text" class="w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm" placeholder="08...">
                 </div>
                <div>
                   <label class="block text-sm font-semibold text-slate-700 mb-1">Harga Per Siswa (Rp)</label>
                   <div class="relative">
                      <span class="absolute left-3 top-2 text-slate-400 font-bold text-sm">Rp</span>
                      <input v-model.number="formData.pricePerStudent" type="number" class="w-full rounded-lg border-slate-300 pl-10 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm" placeholder="0">
                   </div>
                </div>
             </div>
          </section>

          <hr class="border-slate-100">

          <section>
             <div class="flex justify-between items-center mb-4">
                <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest">3. Rencana Pelaksanaan</h3>
                <div class="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                   <span class="text-xs font-bold text-slate-600 px-2">Jumlah Sesi:</span>
                   <input v-model.number="tryoutCount" type="number" min="1" class="w-16 text-center text-sm font-bold border-none bg-white rounded shadow-sm focus:ring-0">
                </div>
             </div>

             <div class="space-y-4">
                <div v-for="(item, index) in formDetails" :key="index" class="relative group">
                   <div class="absolute -left-3 top-4 w-6 h-6 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center text-xs font-bold z-10 border-2 border-white ring-1 ring-slate-100">{{ index + 1 }}</div>
                   <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 ml-0 md:ml-2 grid grid-cols-1 md:grid-cols-4 gap-4 transition-all hover:border-indigo-300 hover:shadow-sm hover:bg-white">
                      <div>
                         <label class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Mata Pelajaran</label>
                         <input v-model="item.subject" type="text" class="w-full text-sm rounded border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="Contoh: Matematika">
                      </div>
                      <div>
                         <label class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Kelas</label>
                         <select v-model="item.grade" class="w-full text-sm rounded border-slate-300 focus:border-indigo-500 focus:ring-indigo-500">
                            <option value="">- Pilih -</option>
                            <option value="10">Kelas 10</option>
                            <option value="11">Kelas 11</option>
                            <option value="12">Kelas 12</option>
                         </select>
                      </div>
                      <div>
                         <label class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Tanggal</label>
                         <input v-model="item.date" type="date" class="w-full text-sm rounded border-slate-300 focus:border-indigo-500 focus:ring-indigo-500">
                      </div>
                      <div>
                         <label class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Kuota Siswa</label>
                         <input v-model.number="item.quota" type="number" class="w-full text-sm rounded border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="0">
                      </div>
                   </div>
                </div>
             </div>
          </section>

          <div class="pt-4">
             <button @click="submitForm" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-1 active:translate-y-0 active:scale-95 flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" /></svg>
                SIMPAN PENGAJUAN
             </button>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
           🗂️ Riwayat Pengajuan
           <span v-if="submissionsList.length" class="bg-slate-200 text-slate-600 text-xs py-0.5 px-2 rounded-full">{{ submissionsList.length }}</span>
        </h2>

        <div v-if="submissionsList.length === 0" class="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-300">
           <div class="text-4xl mb-3">📭</div>
           <p class="text-slate-500 font-medium">Belum ada data pengajuan.</p>
           <p class="text-sm text-slate-400">Isi formulir di atas untuk membuat pengajuan baru.</p>
        </div>

        <div v-for="(sub, index) in submissionsList" :key="sub.id" class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow animate-fade-in-up">
           
           <div class="p-5 bg-slate-50 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div class="flex items-start gap-3">
                 <div class="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 font-bold shadow-sm">
                    {{ submissionsList.length - index }}
                 </div>
                 <div>
                    <h3 class="text-lg font-bold text-slate-800 leading-tight">{{ sub.schoolName }}</h3>
                    <div class="flex flex-wrap items-center gap-2 mt-1">
                       <span :class="sub.executionType === 'mandiri' ? 'bg-purple-100 text-purple-700' : 'bg-indigo-100 text-indigo-700'" class="text-[10px] font-bold px-2 py-0.5 rounded border border-transparent uppercase tracking-wide">
                          {{ sub.executionType }}
                       </span>
                       <span class="text-xs text-slate-500 flex items-center gap-1">
                          👤 {{ sub.picName }}
                       </span>
                       <span class="text-xs text-slate-400">•</span>
                       <span class="text-xs text-slate-500">{{ formatDate(sub.submittedAt) }}</span>
                    </div>
                    
                    <div v-if="sub.mouLink" class="mt-2">
                       <a :href="sub.mouLink" target="_blank" class="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-white border border-slate-300 px-2 py-1 rounded hover:bg-slate-50 hover:text-indigo-600 transition">
                          📎 {{ sub.mouFileName }}
                       </a>
                    </div>
                 </div>
              </div>

              <div class="text-right bg-white px-4 py-2 rounded-lg border border-slate-100 shadow-sm min-w-[140px]">
                 <div class="text-[10px] text-slate-400 font-bold uppercase">Estimasi Tagihan</div>
                 <div class="text-lg font-bold text-emerald-600">{{ formatRupiah(sub.totalEstBill) }}</div>
              </div>
           </div>

           <div class="p-4 border-b border-slate-100 bg-white">
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                 <button @click="toggleApproval(sub, 'manager')" 
                    class="group flex flex-col items-center justify-center p-2 rounded-lg border transition-all relative overflow-hidden"
                    :class="sub.approvals.manager ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100 hover:border-slate-300'">
                    <span class="text-[10px] font-bold uppercase mb-1" :class="sub.approvals.manager ? 'text-emerald-700' : 'text-slate-400'">1. Manajer</span>
                    <div :class="sub.approvals.manager ? 'text-emerald-600' : 'text-slate-300'">
                       <span v-if="sub.approvals.manager" class="text-lg">✅ Approved</span>
                       <span v-else class="text-lg font-bold">...</span>
                    </div>
                 </button>

                 <button @click="toggleApproval(sub, 'mbx')" 
                    class="group flex flex-col items-center justify-center p-2 rounded-lg border transition-all"
                    :class="sub.approvals.mbx ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100 hover:border-slate-300'">
                    <span class="text-[10px] font-bold uppercase mb-1" :class="sub.approvals.mbx ? 'text-emerald-700' : 'text-slate-400'">2. Tim MBX</span>
                    <div :class="sub.approvals.mbx ? 'text-emerald-600' : 'text-slate-300'">
                       <span v-if="sub.approvals.mbx" class="text-lg">✅ Approved</span>
                       <span v-else class="text-lg font-bold">...</span>
                    </div>
                 </button>

                 <button @click="toggleApproval(sub, 'education')" 
                    class="group flex flex-col items-center justify-center p-2 rounded-lg border transition-all"
                    :class="sub.approvals.education ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100 hover:border-slate-300'">
                    <span class="text-[10px] font-bold uppercase mb-1" :class="sub.approvals.education ? 'text-emerald-700' : 'text-slate-400'">3. Pendidikan</span>
                    <div :class="sub.approvals.education ? 'text-emerald-600' : 'text-slate-300'">
                       <span v-if="sub.approvals.education" class="text-lg">✅ Approved</span>
                       <span v-else class="text-lg font-bold">...</span>
                    </div>
                 </button>

                 <button @click="toggleApproval(sub, 'finance')" 
                    class="group flex flex-col items-center justify-center p-2 rounded-lg border transition-all"
                    :class="sub.approvals.finance ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100 hover:border-slate-300'">
                    <span class="text-[10px] font-bold uppercase mb-1" :class="sub.approvals.finance ? 'text-emerald-700' : 'text-slate-400'">4. Keuangan</span>
                    <div :class="sub.approvals.finance ? 'text-emerald-600' : 'text-slate-300'">
                       <span v-if="sub.approvals.finance" class="text-lg">✅ Approved</span>
                       <span v-else class="text-lg font-bold">...</span>
                    </div>
                 </button>
              </div>
           </div>

           <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                 <thead class="text-xs text-slate-400 uppercase bg-slate-50/50 border-b border-slate-100">
                    <tr>
                       <th class="px-6 py-3 font-bold">Detail Mapel</th>
                       <th class="px-6 py-3 font-bold">Jadwal & Kuota</th>
                       <th class="px-6 py-3 font-bold text-center">Status</th>
                       <th class="px-6 py-3 font-bold">Akses & Hasil</th>
                    </tr>
                 </thead>
                 <tbody class="divide-y divide-slate-100">
                    <tr v-for="(detail, i) in sub.details" :key="i" class="hover:bg-slate-50/80">
                       <td class="px-6 py-4">
                          <div class="font-bold text-slate-700">{{ detail.subject || 'Tanpa Mapel' }}</div>
                          <div class="text-xs text-slate-500 mt-0.5">Kelas {{ detail.grade || '-' }}</div>
                       </td>
                       <td class="px-6 py-4">
                          <div class="text-slate-700">{{ formatDate(detail.date) }}</div>
                          <div class="text-xs font-bold text-slate-400 mt-0.5">{{ detail.quota }} Peserta</div>
                       </td>
                       <td class="px-6 py-4 text-center">
                          <span :class="getStatus(detail.date).class" class="inline-block px-2 py-1 rounded text-[10px] font-bold border uppercase tracking-wide">
                             {{ getStatus(detail.date).label }}
                          </span>
                       </td>
                       <td class="px-6 py-4">
                          <div class="flex flex-col gap-1 items-start">
                             <a :href="detail.cbtLink" target="_blank" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 hover:underline">
                                🖥️ Link Ujian
                             </a>
                             <a :href="detail.masterLink" target="_blank" class="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 hover:underline">
                                📄 Master Soal
                             </a>
                             <a v-if="detail.resultLink" :href="detail.resultLink" target="_blank" class="text-xs font-bold text-emerald-600 hover:text-emerald-800 flex items-center gap-1 hover:underline mt-1">
                                📊 Download Hasil
                             </a>
                          </div>
                       </td>
                    </tr>
                 </tbody>
              </table>
           </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
/* Utility Animation */
.animate-fade-in-up {
  animation: fadeInUp 0.5s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>