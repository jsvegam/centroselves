import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '../../../payload.config'

export const dynamic = 'force-dynamic'

const FAQS_DATA = [
  {
    question: '¿Por qué partir una psicoterapia?',
    answer: 'Iniciar un proceso de psicoterapia es una oportunidad para explorar y comprender aquello que genera malestar, revisar nuestras relaciones y encontrar formas de afrontar experiencias y situaciones.',
    order: 1,
  },
  {
    question: '¿Cómo es la primera sesión?',
    answer: 'La primera sesión es una instancia para conocernos y empezar a hablar sobre lo que te trae a terapia. También revisaremos algunos antecedentes y hablaremos de tus inquietudes y expectativas del espacio.',
    order: 2,
  },
  {
    question: '¿Cuánto duran las sesiones y cada cuánto son?',
    answer: 'Las sesiones tienen una duración de 55 a 60 minutos aproximadamente. La frecuencia puede ser semanal, quincenal o mensual, según las necesidades del proceso y los acuerdos que establezcamos.',
    order: 3,
  },
  {
    question: '¿Las sesiones son presenciales u online?',
    answer: 'Las sesiones de psicoterapia pueden ser tanto presenciales como online dependiendo de cuál modalidad se acomode mejor a tus posibilidades y necesidades.',
    order: 4,
  },
  {
    question: '¿Cómo funciona el reembolso?',
    answer: 'Después de cada sesión se emitirá una boleta de honorarios a nombre del consultante o de quien corresponda, la que será enviada al correo electrónico indicado. Esta boleta puede presentarse a la Isapre o aseguradora para solicitar el reembolso, de acuerdo con las condiciones y coberturas de cada plan.',
    order: 5,
  },
  {
    question: '¿Cuál es el valor y cómo puedo pagar?',
    answer: 'Las tarifas de cada sesión varían según el tipo de psicoterapia. La terapia individual, de pareja y familiar varían en costo según la modalidad: presencial u online (para más detalles puedes revisar la sección "Atención psicológica"). Se puede pagar mediante transferencia electrónica, con derecho a boleta para reembolsos. Una vez hecho el pago se solicita enviar el comprobante de pago vía Mail o whatsapp.',
    order: 6,
  },
  {
    question: '¿Qué ocurre si necesito reagendar o cancelar una sesión?',
    answer: 'Para cancelar o reagendar una sesión, se solicita avisar con al menos 24 horas de anticipación. Si no se recibe aviso dentro de ese plazo, se cobrará el valor de la sesión reservada. En ese caso, será necesario coordinar una nueva hora según la disponibilidad de agenda.',
    order: 7,
  },
  {
    question: '¿Cómo agendar mi primera sesión?',
    answer: 'Puedes agendar tu primera sesión escribiéndome directamente por WhatsApp: +56(9) 88841961 o al Correo: contacto@centroselves.cl. Te responderé a la brevedad para coordinar un horario.',
    order: 8,
  },
]

export async function GET() {
  try {
    const payload = await getPayload({ config })

    // Delete all existing FAQs
    const existing = await payload.find({
      collection: 'faqs',
      limit: 100,
    })

    for (const faq of existing.docs) {
      await payload.delete({
        collection: 'faqs',
        id: faq.id,
      })
    }

    // Create new FAQs
    const created = []
    for (const faq of FAQS_DATA) {
      const newFaq = await payload.create({
        collection: 'faqs',
        data: faq,
      })
      created.push(newFaq)
    }

    return NextResponse.json({
      success: true,
      message: `✅ ${created.length} FAQs actualizadas exitosamente`,
      faqs: created.map(f => ({ question: f.question, order: f.order })),
    })
  } catch (error: any) {
    console.error('Error updating FAQs:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
