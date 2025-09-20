import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Upload, 
  User, 
  Phone, 
  Mail,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react'

const ServiceForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    nik: '',
    phone: '',
    email: '',
    address: '',
    service: '',
    description: '',
    urgency: 'normal'
  })

  const [files, setFiles] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const services = [
    {
      id: 'domisili',
      name: 'Surat Keterangan Domisili',
      sla: '3 Jam',
      requirements: ['KTP Asli', 'KK Asli', 'Surat Pengantar RT/RW']
    },
    {
      id: 'iumk',
      name: 'Izin Usaha Mikro Kecil (IUMK)',
      sla: '5 Jam',
      requirements: ['KTP Asli', 'NPWP', 'Foto Usaha', 'Surat Keterangan Domisili']
    },
    {
      id: 'pengantar-ktp',
      name: 'Surat Pengantar KTP/KK',
      sla: '2 Jam',
      requirements: ['KTP Lama (jika ada)', 'KK Asli', 'Akta Kelahiran']
    },
    {
      id: 'tidak-mampu',
      name: 'Surat Keterangan Tidak Mampu',
      sla: '4 Jam',
      requirements: ['KTP Asli', 'KK Asli', 'Surat Pengantar RT/RW', 'Foto Rumah']
    },
    {
      id: 'pindah',
      name: 'Surat Keterangan Pindah',
      sla: '3 Jam',
      requirements: ['KTP Asli', 'KK Asli', 'Surat Pengantar RT/RW', 'Alamat Tujuan']
    },
    {
      id: 'usaha',
      name: 'Surat Keterangan Usaha',
      sla: '4 Jam',
      requirements: ['KTP Asli', 'NPWP', 'Foto Tempat Usaha', 'Surat Keterangan Domisili']
    }
  ]

  const urgencyOptions = [
    { value: 'normal', label: 'Normal', description: 'Proses sesuai SLA standar', color: 'text-blue-600' },
    { value: 'urgent', label: 'Mendesak', description: 'Proses dipercepat (jika memungkinkan)', color: 'text-orange-600' },
    { value: 'emergency', label: 'Darurat', description: 'Proses prioritas tinggi', color: 'text-red-600' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files)
    setFiles(prev => [...prev, ...selectedFiles])
  }

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const generateTicketCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let result = 'GIS-'
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Generate ticket code
      const ticketCode = generateTicketCode()
      
      // Get selected service details
      const selectedService = services.find(s => s.id === formData.service)
      
      // Prepare WhatsApp message
      const message = `🎫 *PENGAJUAN LAYANAN KELURAHAN*

📋 *Kode Tiket:* ${ticketCode}
👤 *Nama:* ${formData.name}
🆔 *NIK:* ${formData.nik}
📱 *WhatsApp:* ${formData.phone}
📧 *Email:* ${formData.email}
📍 *Alamat:* ${formData.address}

🏢 *Layanan:* ${selectedService?.name || formData.service}
⏱️ *Estimasi Proses:* ${selectedService?.sla || 'Sesuai SLA'}
🚨 *Tingkat Urgensi:* ${urgencyOptions.find(u => u.value === formData.urgency)?.label}

📝 *Keterangan Tambahan:*
${formData.description || 'Tidak ada keterangan tambahan'}

📎 *Dokumen Terlampir:* ${files.length} file(s)
${files.map((file, index) => `${index + 1}. ${file.name}`).join('\n')}

✅ *Status:* Menunggu Verifikasi Admin

---
*Graha Indah Service - Layanan Kelurahan Digital*
Anda akan menerima notifikasi WhatsApp untuk setiap update status permohonan.

Untuk melacak status: kirim pesan "LACAK ${ticketCode}"`

      // Send to WhatsApp
      const phoneNumber = '6288290286954'
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank')
      
      // Show success message
      alert(`✅ Permohonan berhasil dikirim!\n\nKode Tiket: ${ticketCode}\n\nAnda akan diarahkan ke WhatsApp untuk mengirim dokumen pendukung. Tim kami akan segera memproses permohonan Anda.`)
      
      // Reset form
      setFormData({
        name: '',
        nik: '',
        phone: '',
        email: '',
        address: '',
        service: '',
        description: '',
        urgency: 'normal'
      })
      setFiles([])
      
    } catch (error) {
      alert('❌ Terjadi kesalahan. Silakan coba lagi atau hubungi admin.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedService = services.find(s => s.id === formData.service)

  return (
    <section id="ajukan" className="py-20 bg-white dark:bg-gray-900">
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
            Ajukan{' '}
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Layanan Sekarang
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Isi formulir di bawah ini untuk mengajukan layanan kelurahan. 
            Anda akan menerima kode tiket dan notifikasi WhatsApp real-time.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                  <User className="w-6 h-6 mr-2 text-blue-600" />
                  Informasi Pribadi
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                      placeholder="Masukkan nama lengkap sesuai KTP"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      NIK *
                    </label>
                    <input
                      type="text"
                      name="nik"
                      value={formData.nik}
                      onChange={handleInputChange}
                      required
                      maxLength="16"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                      placeholder="16 digit NIK"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nomor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                      placeholder="08123456789"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Alamat Lengkap *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors resize-none"
                    placeholder="Alamat lengkap sesuai KTP"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                  <FileText className="w-6 h-6 mr-2 text-green-600" />
                  Pilih Layanan
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Jenis Layanan *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                  >
                    <option value="">Pilih layanan yang dibutuhkan</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} - Estimasi: {service.sla}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Service Details */}
                {selectedService && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
                  >
                    <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-2 flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Persyaratan untuk {selectedService.name}
                    </h4>
                    <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                      {selectedService.requirements.map((req, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">
                      <strong>Estimasi Proses:</strong> {selectedService.sla}
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Urgency Level */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                  <AlertCircle className="w-6 h-6 mr-2 text-orange-600" />
                  Tingkat Urgensi
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {urgencyOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.urgency === option.value
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="urgency"
                        value={option.value}
                        checked={formData.urgency === option.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className="flex-1">
                        <div className={`font-semibold ${option.color}`}>
                          {option.label}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          {option.description}
                        </div>
                      </div>
                      {formData.urgency === option.value && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* File Upload */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Upload className="w-6 h-6 mr-2 text-purple-600" />
                  Upload Dokumen
                </h3>
                
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    Drag & drop files atau klik untuk memilih
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Format: PDF, JPG, PNG (Maksimal 5MB per file)
                  </p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
                  >
                    Pilih File
                  </label>
                </div>

                {/* File List */}
                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-5 h-5 text-blue-600" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Keterangan Tambahan
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors resize-none"
                  placeholder="Jelaskan kebutuhan khusus atau informasi tambahan yang diperlukan..."
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-12 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Kirim Permohonan via WhatsApp
                    </>
                  )}
                </Button>
                
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Dengan mengirim formulir ini, Anda akan diarahkan ke WhatsApp untuk melengkapi pengiriman dokumen
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ServiceForm
