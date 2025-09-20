import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  XCircle,
  Eye,
  MessageCircle
} from 'lucide-react'

const TrackingForm = () => {
  const [trackingCode, setTrackingCode] = useState('')
  const [nik, setNik] = useState('')
  const [trackingResult, setTrackingResult] = useState(null)
  const [isSearching, setIsSearching] = useState(false)

  // Mock data untuk demo
  const mockData = {
    'GIS-ABC123': {
      ticketCode: 'GIS-ABC123',
      name: 'John Doe',
      service: 'Surat Keterangan Domisili',
      status: 'diproses',
      submittedAt: '2024-01-15 09:30:00',
      estimatedCompletion: '2024-01-15 12:30:00',
      timeline: [
        {
          status: 'diajukan',
          title: 'Permohonan Diterima',
          description: 'Permohonan berhasil diterima sistem',
          timestamp: '2024-01-15 09:30:00',
          completed: true
        },
        {
          status: 'ditinjau',
          title: 'Sedang Ditinjau',
          description: 'Dokumen sedang dalam proses verifikasi admin',
          timestamp: '2024-01-15 10:15:00',
          completed: true
        },
        {
          status: 'diproses',
          title: 'Sedang Diproses',
          description: 'Dokumen sedang dalam tahap pembuatan',
          timestamp: '2024-01-15 11:00:00',
          completed: true
        },
        {
          status: 'selesai',
          title: 'Selesai',
          description: 'Dokumen siap diambil atau dikirim',
          timestamp: null,
          completed: false
        }
      ],
      notifications: [
        {
          message: 'Permohonan Anda telah diterima dengan kode tiket GIS-ABC123',
          timestamp: '2024-01-15 09:30:00',
          type: 'info'
        },
        {
          message: 'Dokumen Anda sedang dalam proses verifikasi',
          timestamp: '2024-01-15 10:15:00',
          type: 'info'
        },
        {
          message: 'Dokumen Anda sedang dalam tahap pembuatan',
          timestamp: '2024-01-15 11:00:00',
          type: 'success'
        }
      ]
    },
    'GIS-DEF456': {
      ticketCode: 'GIS-DEF456',
      name: 'Jane Smith',
      service: 'Izin Usaha Mikro Kecil (IUMK)',
      status: 'selesai',
      submittedAt: '2024-01-14 14:20:00',
      estimatedCompletion: '2024-01-14 19:20:00',
      timeline: [
        {
          status: 'diajukan',
          title: 'Permohonan Diterima',
          description: 'Permohonan berhasil diterima sistem',
          timestamp: '2024-01-14 14:20:00',
          completed: true
        },
        {
          status: 'ditinjau',
          title: 'Sedang Ditinjau',
          description: 'Dokumen sedang dalam proses verifikasi admin',
          timestamp: '2024-01-14 15:00:00',
          completed: true
        },
        {
          status: 'diproses',
          title: 'Sedang Diproses',
          description: 'Dokumen sedang dalam tahap pembuatan',
          timestamp: '2024-01-14 16:30:00',
          completed: true
        },
        {
          status: 'selesai',
          title: 'Selesai',
          description: 'Dokumen siap diambil di kantor kelurahan',
          timestamp: '2024-01-14 18:45:00',
          completed: true
        }
      ],
      notifications: [
        {
          message: 'Permohonan Anda telah diterima dengan kode tiket GIS-DEF456',
          timestamp: '2024-01-14 14:20:00',
          type: 'info'
        },
        {
          message: 'Dokumen Anda sedang dalam proses verifikasi',
          timestamp: '2024-01-14 15:00:00',
          type: 'info'
        },
        {
          message: 'Dokumen Anda sedang dalam tahap pembuatan',
          timestamp: '2024-01-14 16:30:00',
          type: 'success'
        },
        {
          message: 'Dokumen Anda telah selesai dan siap diambil',
          timestamp: '2024-01-14 18:45:00',
          type: 'success'
        }
      ]
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'diajukan':
        return <FileText className="w-5 h-5 text-blue-600" />
      case 'ditinjau':
        return <Eye className="w-5 h-5 text-yellow-600" />
      case 'diproses':
        return <Clock className="w-5 h-5 text-purple-600" />
      case 'selesai':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'ditolak':
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'diajukan':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'ditinjau':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'diproses':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'selesai':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'ditolak':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    setIsSearching(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Check mock data
      const result = mockData[trackingCode.toUpperCase()]
      
      if (result) {
        setTrackingResult(result)
      } else {
        setTrackingResult(null)
        alert('❌ Kode tiket tidak ditemukan. Pastikan kode tiket yang Anda masukkan benar.')
      }
    } catch (error) {
      alert('❌ Terjadi kesalahan saat mencari data. Silakan coba lagi.')
    } finally {
      setIsSearching(false)
    }
  }

  const handleWhatsAppContact = () => {
    const phoneNumber = '6288290286954'
    const message = trackingCode 
      ? `Halo, saya ingin menanyakan status permohonan dengan kode tiket ${trackingCode.toUpperCase()}. Mohon informasinya.`
      : 'Halo, saya ingin menanyakan tentang status permohonan saya. Mohon bantuannya.'
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '-'
    const date = new Date(timestamp)
    return date.toLocaleString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <section id="lacak" className="py-20 bg-gray-50 dark:bg-gray-800">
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
            Lacak Status{' '}
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Permohonan
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Masukkan kode tiket atau NIK untuk melacak status permohonan layanan Anda secara real-time.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg mb-8"
          >
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Kode Tiket
                  </label>
                  <input
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors uppercase"
                    placeholder="Contoh: GIS-ABC123"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    NIK (Opsional)
                  </label>
                  <input
                    type="text"
                    value={nik}
                    onChange={(e) => setNik(e.target.value)}
                    maxLength="16"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
                    placeholder="16 digit NIK"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  type="submit"
                  disabled={!trackingCode || isSearching}
                  className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSearching ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Mencari...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5 mr-2" />
                      Lacak Status
                    </>
                  )}
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleWhatsAppContact}
                  className="px-8 py-3 text-lg font-semibold"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Tanya via WhatsApp
                </Button>
              </div>
            </form>

            {/* Demo Codes */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                🎯 Coba Demo dengan Kode Tiket Berikut:
              </h4>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTrackingCode('GIS-ABC123')}
                  className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-700 transition-colors"
                >
                  GIS-ABC123 (Sedang Diproses)
                </button>
                <button
                  onClick={() => setTrackingCode('GIS-DEF456')}
                  className="px-3 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 rounded-full text-sm hover:bg-green-200 dark:hover:bg-green-700 transition-colors"
                >
                  GIS-DEF456 (Selesai)
                </button>
              </div>
            </div>
          </motion.div>

          {/* Tracking Result */}
          {trackingResult && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg"
            >
              {/* Header Info */}
              <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {trackingResult.service}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Kode Tiket: <span className="font-mono font-semibold">{trackingResult.ticketCode}</span>
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Nama: <span className="font-semibold">{trackingResult.name}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(trackingResult.status)}`}>
                      {getStatusIcon(trackingResult.status)}
                      <span className="ml-2 capitalize">{trackingResult.status}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Diajukan: {formatTimestamp(trackingResult.submittedAt)}
                    </p>
                    {trackingResult.estimatedCompletion && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Estimasi Selesai: {formatTimestamp(trackingResult.estimatedCompletion)}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Timeline Proses
                </h4>
                <div className="space-y-6">
                  {trackingResult.timeline.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        step.completed 
                          ? 'bg-green-100 dark:bg-green-900' 
                          : 'bg-gray-100 dark:bg-gray-700'
                      }`}>
                        {step.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className={`font-semibold ${
                            step.completed 
                              ? 'text-gray-900 dark:text-white' 
                              : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {step.title}
                          </h5>
                          {step.timestamp && (
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {formatTimestamp(step.timestamp)}
                            </span>
                          )}
                        </div>
                        <p className={`text-sm ${
                          step.completed 
                            ? 'text-gray-600 dark:text-gray-300' 
                            : 'text-gray-400 dark:text-gray-500'
                        }`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notifications */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Riwayat Notifikasi WhatsApp
                </h4>
                <div className="space-y-4">
                  {trackingResult.notifications.map((notification, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <MessageCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-gray-900 dark:text-white text-sm">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {formatTimestamp(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Support */}
              <div className="mt-8 p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-semibold text-green-900 dark:text-green-200 mb-1">
                      Butuh Bantuan?
                    </h5>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Hubungi kami via WhatsApp untuk informasi lebih lanjut tentang permohonan Anda.
                    </p>
                  </div>
                  <Button
                    onClick={handleWhatsAppContact}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Hubungi
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

export default TrackingForm
