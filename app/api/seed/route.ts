import { getPayloadClient } from '@/lib/payload'
import { NextResponse } from 'next/server'

async function pushSchema(payload: any) {
  const adapter = payload.db
  const { pushSchema: drizzlePush } = adapter.requireDrizzleKit()
  const { apply } = await drizzlePush(
    adapter.schema,
    adapter.drizzle,
    adapter.schemaName ? [adapter.schemaName] : undefined,
    adapter.tablesFilter,
  )
  await apply()
}

export async function GET() {
  try {
    const payload = await getPayloadClient()

    // Push schema to create tables
    await pushSchema(payload)

    // Create admin user
    try {
      await payload.create({
        collection: 'users',
        data: {
          email: 'admin@centroselves.cl',
          password: 'admin123',
          name: 'Andrés González',
        },
      })
    } catch {
      // user may already exist
    }

    // Site Settings
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        siteName: 'Centro Selves',
        whatsapp: '56988841961',
        instagram: '@centro.selves',
        phone: '+56 9 8884 1961',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53282.19785498498!2d-70.6693!3d-33.4489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c5410425af2f%3A0x8475d53c400f0931!2sSantiago%2C%20Chile!5e0!3m2!1ses!2scl!4v1',
      },
    })

    // Home Page
    await payload.updateGlobal({
      slug: 'home-page',
      data: {
        heroTitle: 'Centro Selves',
        heroSubtitle: 'Psicoterapia Sistémico-Relacional',
        heroDescription: 'Atención psicológica a adultos, parejas y familias desde una perspectiva sistémico-relacional. Psicoterapia individual, psicoterapia de pareja y psicoterapia familiar.',
        ctaText: 'Agendar una hora',
        faqCtaTitle: '¿Tienes dudas?',
        faqCtaDescription: 'Revisa las preguntas frecuentes o contáctame directamente',
      },
    })

    // About
    await payload.updateGlobal({
      slug: 'about',
      data: {
        title: 'Sobre Centro Selves',
        subtitle: 'Psicoterapia Sistémico-Relacional',
        therapistName: 'Andrés González Morales',
        therapistRole: 'Psicólogo clínico',
        credentials: [
          { text: 'Psicólogo clínico egresado de la Universidad Diego Portales' },
          { text: 'Diplomado en Psicoterapia Sistémica y Familiar, Universidad de Chile' },
          { text: 'Cursando Magíster de Psicología Clínica de Adultos: Línea Sistémico-Relacional (2026 hasta la actualidad)' },
          { text: 'Experiencia con consultantes adultos y tercera edad en salud mental en dispositivos de la red pública: Centro Comunitario de Salud Mental (COSAM) y consulta privada' },
        ],
        aboutText: 'Centro Selves es un centro de atención psicológica que ofrece psicoterapia a adultos, desde una perspectiva sistémico-relacional, que estén atravesando diferentes tipos de dificultades, malestares o problemas de salud mental que estén afectando tu vida personal, de pareja o familiar.\n\nDesde la psicoterapia sistémico-relacional, las relaciones dan forma a quienes somos, qué creemos, cómo sentimos y nos comportamos con los demás, de modo que permite prestar especial atención a tus relaciones más significativas y contextos personales en donde estas ocurren, sin perder de vista tu singularidad.\n\nHoy más que nunca, ante la creciente desarticulación social, es crucial observar nuestras relaciones, cuidar de ellas y detenernos a pensar en cómo participamos de estas, tanto en lo que sostiene nuestra felicidad como también nuestro dolor. La salud mental va de la mano con la compañía, cuidado en conjunto y del entendimiento que ningún pensamiento, emoción o comportamiento está desconectado de su entorno ni mucho menos de quienes nos rodean.\n\nCentro Selves es una iniciativa de Andrés González Morales, psicólogo clínico, que tiene por proyecciones incorporar a nuevos/as miembros/as para conformar un equipo de profesionales capacitado, reflexivo y acogedor que pueda acompañarte por el motivo que te lleva a venir a terapia.',
        approachTitle: 'Áreas de acompañamiento',
        approachText: 'Este proyecto tiene por objetivo acompañarte y participar activamente de tus procesos de cambio ante la situación que te/les genera(n) malestar o que estén asociados a:',
        audiences: [
          { text: 'Ansiedad' },
          { text: 'Depresión' },
          { text: 'Estrés' },
          { text: 'Autoestima' },
          { text: 'Crisis de pánico' },
          { text: 'Conducta alimentaria' },
          { text: 'Bipolaridad' },
          { text: 'Crisis vitales o momentos de cambio' },
          { text: 'Conflictos de pareja, celos e infidelidades' },
          { text: 'Conflictos familiares o con otras personas significativas' },
          { text: 'Límites, autonomía, dependencia e independencia' },
          { text: 'Rupturas amorosas, duelos y pérdidas significativas' },
          { text: 'Problemas de comunicación en la pareja' },
          { text: 'Soledad o dificultad para relacionarse' },
          { text: 'Identidad y expresión' },
        ],
        principles: [
          { title: 'Confidencialidad', description: 'Respeto absoluto por tu privacidad' },
          { title: 'Respeto', description: 'Sin juicios, con aceptación' },
          { title: 'Compromiso', description: 'Con tu proceso y bienestar' },
          { title: 'Calidez', description: 'Un espacio seguro y acogedor' },
        ],
      },
    })

    // Contact Page
    await payload.updateGlobal({
      slug: 'contact-page',
      data: {
        title: '¿Cómo agendar mi primera sesión?',
        subtitle: 'Contáctame directamente por WhatsApp o Instagram',
      },
    })

    // Services Page
    await payload.updateGlobal({
      slug: 'services-page',
      data: {
        title: 'Atención Psicológica',
        subtitle: 'Psicoterapia individual, de pareja y familiar',
        infoItems: [
          { text: 'Se emite boleta para reembolso con seguros complementarios' },
          { text: 'Modalidad presencial y online disponibles' },
          { text: 'Pago mediante transferencia electrónica' },
        ],
        ctaText: 'Consultar disponibilidad',
      },
    })

    // FAQ Page
    await payload.updateGlobal({
      slug: 'faq-page',
      data: {
        title: 'Preguntas Frecuentes',
        subtitle: 'Resolvemos tus dudas sobre el proceso terapéutico',
      },
    })

    // Navigation Items
    const existingNav = await payload.find({ collection: 'nav-items' })
    if (existingNav.docs.length === 0) {
      const navItems = [
        { label: 'Inicio', href: '/', order: 1, visible: true },
        { label: 'Sobre Centro Selves', href: '/sobre-nosotros', order: 2, visible: true },
        { label: 'Atención Psicológica', href: '/servicios', order: 3, visible: true },
        { label: 'Preguntas Frecuentes', href: '/preguntas-frecuentes', order: 4, visible: true },
        { label: 'Contacto', href: '/contacto', order: 5, visible: true },
      ]
      for (const item of navItems) {
        await payload.create({ collection: 'nav-items', data: item })
      }
    }

    // Services
    const existingServices = await payload.find({ collection: 'services' })
    if (existingServices.docs.length === 0) {
      const services = [
        {
          name: 'Psicoterapia Individual',
          description: 'La psicoterapia individual es un espacio de encuentro sensible y reflexivo atento a aquello que te genera malestar o te trae a terapia. Aquí podemos explorar aquello que te preocupa como también otras experiencias o ámbitos de tu interés, para abrir paso a nuevas posibilidades de ser y relacionarte.',
          modalities: [
            { name: 'Online', price: '$35.000' },
            { name: 'Presencial', price: '$40.000' },
          ],
          duration: '55-60 min',
          price: '$35.000',
          order: 1,
        },
        {
          name: 'Psicoterapia de Pareja',
          description: 'La psicoterapia de pareja es un espacio de encuentro en el que ambos integrantes pueden compartir sus experiencias, perspectivas y emociones respecto de aquello que los trae a terapia. En conjunto, podrán explorar qué quieren, qué necesitan y si desean continuar, hacer una pausa o poner término a la relación. A través de conversaciones terapéuticas, intentaremos ampliar las formas de comprender lo que ocurre entre ambos, relacionarse y considerar nuevas posibilidades para sí mismos y para la relación.',
          modalities: [
            { name: 'Online', price: '$35.000' },
            { name: 'Presencial', price: '$40.000' },
          ],
          duration: '55-60 min',
          price: '$35.000',
          order: 2,
        },
        {
          name: 'Psicoterapia Familiar',
          description: 'La psicoterapia familiar es una modalidad de trabajo terapéutico centrada en el sistema familiar y en sus relaciones. En este espacio el foco no está puesto en un integrante en particular, sino en las dinámicas, patrones, estructuras y posiciones de cada miembro. Por ello, la voz de cada integrante importa y puede ser fundamental para el cambio.',
          modalities: [
            { name: 'Online', price: '$35.000' },
            { name: 'Presencial', price: '$40.000' },
          ],
          duration: '55-60 min',
          price: '$35.000',
          order: 3,
        },
      ]
      for (const service of services) {
        await payload.create({ collection: 'services', data: service })
      }
    }

    // FAQs
    const existingFaqs = await payload.find({ collection: 'faqs' })
    if (existingFaqs.docs.length === 0) {
      const faqs = [
        { question: '¿Por qué partir una psicoterapia?', answer: 'Iniciar un proceso de psicoterapia es una oportunidad para explorar y comprender aquello que genera malestar, revisar nuestras relaciones y encontrar formas de afrontar experiencias y situaciones.', order: 1 },
        { question: '¿Cómo es la primera sesión?', answer: 'La primera sesión es una instancia para conocernos y empezar a hablar sobre lo que te trae a terapia. También revisaremos algunos antecedentes y hablaremos de tus inquietudes y expectativas del espacio.', order: 2 },
        { question: '¿Cuánto duran las sesiones y cada cuánto son?', answer: 'Las sesiones tienen una duración de 55 a 60 minutos aproximadamente. La frecuencia puede ser semanal, quincenal o mensual, según las necesidades del proceso y los acuerdos que establezcamos.', order: 3 },
        { question: '¿Las sesiones son presenciales u online?', answer: 'Las sesiones de psicoterapia pueden ser tanto presenciales como online dependiendo de cuál modalidad se acomode mejor a tus posibilidades y necesidades.', order: 4 },
        { question: '¿Cómo funciona el reembolso?', answer: 'Después de cada sesión se emitirá una boleta de honorarios a nombre del consultante o de quien corresponda, la que será enviada al correo electrónico indicado. Esta boleta puede presentarse a la Isapre o aseguradora para solicitar el reembolso, de acuerdo con las condiciones y coberturas de cada plan.', order: 5 },
        { question: '¿Cuál es el valor y cómo puedo pagar?', answer: 'Las tarifas de cada sesión varían según el tipo de psicoterapia. La terapia individual, de pareja y familiar varían en costo según la modalidad: presencial u online (para más detalles puedes revisar la sección "Atención psicológica"). Se puede pagar mediante transferencia electrónica, con derecho a boleta para reembolsos. Una vez hecho el pago se solicita enviar el comprobante de pago vía Mail o whatsapp.', order: 6 },
        { question: '¿Qué ocurre si necesito reagendar o cancelar una sesión?', answer: 'Para cancelar o reagendar una sesión, se solicita avisar con al menos 24 horas de anticipación. Si no se recibe aviso dentro de ese plazo, se cobrará el valor de la sesión reservada. En ese caso, será necesario coordinar una nueva hora según la disponibilidad de agenda.', order: 7 },
        { question: '¿Cómo agendar mi primera sesión?', answer: 'Puedes agendar tu primera sesión escribiéndome directamente por WhatsApp: +56(9) 88841961 o al Correo: contacto@centroselves.cl. Te responderé a la brevedad para coordinar un horario.', order: 8 },
      ]
      for (const faq of faqs) {
        await payload.create({ collection: 'faqs', data: faq })
      }
    }

    return NextResponse.json({ success: true, message: 'Seed completed. Login: admin@centroselves.cl / admin123' })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
