import { motion } from 'framer-motion'
import { 
  FileText, 
  Upload, 
  Clock, 
  CheckCircle, 
  Smartphone,
  ArrowRight
} from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      icon: FileText,
      title: 'Pilih Layanan',
      description: 'Pilih jenis layanan kelurahan yang Anda butuhkan dari daftar layanan yang tersedia.',
      details: ['Lihat persyaratan', 'Estimasi waktu proses', 'Biaya (jika ada)'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Upload,
      title: 'Upload Dokumen',
      description: 'Unggah dokumen persyaratan yang diperlukan dalam format PDF atau gambar.',
      details: ['Format: PDF, JPG, PNG', 'Maksimal 5MB per file', 'Pastikan dokumen jelas'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Smartphone,
      title: 'Terima Notifikasi',
      description: 'Dapatkan notifikasi WhatsApp real-time untuk setiap update status permohonan.',
      details: ['Notifikasi otomatis', 'Update real-time', 'Riwayat lengkap'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: CheckCircle,
      title: 'Ambil Hasil',
      description: 'Dokumen selesai dapat diambil di kantor kelurahan atau dikirim sesuai pilihan.',
      details: ['Ambil di kantor', 'Kirim via email', 'Download digital'],
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const statusFlow = [
    { status: 'Diajukan', description: 'Permohonan berhasil diterima sistem', color: 'bg-blue-500' },
    { status: 'Ditinjau', description: 'Sedang dalam proses verifikasi admin', color: 'bg-yellow-500' },
    { status: 'Diproses', description: 'Dokumen sedang dalam tahap pembuatan', color: 'bg-purple-500' },
    { status: 'Selesai', description: 'Dokumen siap diambil atau dikirim', color: 'bg-green-500' }
  ]

  return (
    <section id="cara-kerja" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Cara Kerja{' '}
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Platform Kami
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Proses yang sederhana dan transparan untuk mengajukan layanan kelurahan. 
            Ikuti 4 langkah mudah dan dapatkan layanan yang Anda butuhkan.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 dark:from-gray-600 dark:to-gray-700 z-0">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                    <ArrowRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                  </div>
                </div>
              )}

              {/* Step Card */}
              <div className="relative z-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center group hover:scale-105">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} rounded-full mb-4 mt-4`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {step.description}
                </p>

                {/* Details */}
                <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center justify-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Status Flow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Alur Status Permohonan
          </h3>
          
          <div className="grid md:grid-cols-4 gap-6">
            {statusFlow.map((status, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector */}
                {index < statusFlow.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-gray-300 dark:bg-gray-600 z-0"></div>
                )}

                {/* Status Card */}
                <div className="relative z-10 text-center">
                  <div className={`w-12 h-12 ${status.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {status.status}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {status.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* WhatsApp Integration Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8 p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              <h4 className="text-lg font-bold text-green-800 dark:text-green-200">
                Notifikasi WhatsApp Real-time
              </h4>
            </div>
            <p className="text-green-700 dark:text-green-300 text-center">
              Setiap perubahan status akan langsung dikirim ke WhatsApp Anda di nomor{' '}
              <span className="font-semibold">+62 882-9028-6954</span>. 
              Tidak perlu khawatir melewatkan update penting!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
