import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Home, 
  Briefcase, 
  Users, 
  MapPin, 
  Clock, 
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: 'Surat Keterangan Domisili',
      description: 'Pengurusan surat keterangan domisili untuk berbagai keperluan administrasi.',
      sla: '3 Jam',
      requirements: ['KTP Asli', 'KK Asli', 'Surat Pengantar RT/RW'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Briefcase,
      title: 'Izin Usaha Mikro Kecil (IUMK)',
      description: 'Pengurusan izin usaha untuk usaha mikro dan kecil sesuai regulasi terbaru.',
      sla: '5 Jam',
      requirements: ['KTP Asli', 'NPWP', 'Foto Usaha', 'Surat Keterangan Domisili'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Users,
      title: 'Surat Pengantar KTP/KK',
      description: 'Surat pengantar untuk pengurusan KTP baru, perpanjangan, atau Kartu Keluarga.',
      sla: '2 Jam',
      requirements: ['KTP Lama (jika ada)', 'KK Asli', 'Akta Kelahiran'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Home,
      title: 'Surat Keterangan Tidak Mampu',
      description: 'Surat keterangan untuk warga yang membutuhkan bantuan atau keringanan.',
      sla: '4 Jam',
      requirements: ['KTP Asli', 'KK Asli', 'Surat Pengantar RT/RW', 'Foto Rumah'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: MapPin,
      title: 'Surat Keterangan Pindah',
      description: 'Surat keterangan untuk keperluan pindah alamat atau mutasi.',
      sla: '3 Jam',
      requirements: ['KTP Asli', 'KK Asli', 'Surat Pengantar RT/RW', 'Alamat Tujuan'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: FileText,
      title: 'Surat Keterangan Usaha',
      description: 'Surat keterangan untuk membuktikan kepemilikan atau kegiatan usaha.',
      sla: '4 Jam',
      requirements: ['KTP Asli', 'NPWP', 'Foto Tempat Usaha', 'Surat Keterangan Domisili'],
      color: 'from-teal-500 to-teal-600'
    }
  ]

  const handleWhatsAppContact = () => {
    const phoneNumber = '6288290286954'
    const message = 'Halo, saya ingin mengetahui lebih lanjut tentang layanan yang tersedia di Graha Indah Service.'
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="layanan" className="py-20 bg-gray-50 dark:bg-gray-800">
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
            Layanan{' '}
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Kelurahan Digital
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Berbagai layanan kelurahan yang dapat Anda ajukan secara online dengan proses yang 
            cepat, mudah, dan transparan. Semua dengan notifikasi WhatsApp real-time.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105"
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <service.icon className="w-8 h-8" />
                  <div className="flex items-center space-x-1 bg-white/20 px-3 py-1 rounded-full">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">{service.sla}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Persyaratan:
                </h4>
                <ul className="space-y-2 mb-6">
                  {service.requirements.map((req, reqIndex) => (
                    <li key={reqIndex} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={() => scrollToSection('ajukan')}
                  className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-green-600 transition-all duration-300"
                >
                  Ajukan Sekarang
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Tidak Menemukan Layanan yang Anda Cari?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Hubungi kami melalui WhatsApp untuk konsultasi layanan lainnya atau bantuan 
            dalam proses pengajuan. Tim kami siap membantu Anda 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleWhatsAppContact}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Hubungi WhatsApp
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection('lacak')}
              className="px-8 py-3"
            >
              Lacak Status Permohonan
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
