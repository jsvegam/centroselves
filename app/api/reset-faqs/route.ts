import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

const FAQS = [
  { q: '¿Por qué partir una psicoterapia?', a: 'Iniciar un proceso de psicoterapia es una oportunidad para explorar y comprender aquello que genera malestar, revisar nuestras relaciones y encontrar formas de afrontar experiencias y situaciones.', o: 1 },
  { q: '¿Cómo es la primera sesión?', a: 'La primera sesión es una instancia para conocernos y empezar a hablar sobre lo que te trae a terapia. También revisaremos algunos antecedentes y hablaremos de tus inquietudes y expectativas del espacio.', o: 2 },
  { q: '¿Cuánto duran las sesiones y cada cuánto son?', a: 'Las sesiones tienen una duración de 55 a 60 minutos aproximadamente. La frecuencia puede ser semanal, quincenal o mensual, según las necesidades del proceso y los acuerdos que establezcamos.', o: 3 },
  { q: '¿Las sesiones son presenciales u online?', a: 'Las sesiones de psicoterapia pueden ser tanto presenciales como online dependiendo de cuál modalidad se acomode mejor a tus posibilidades y necesidades.', o: 4 },
  { q: '¿Cómo funciona el reembolso?', a: 'Después de cada sesión se emitirá una boleta de honorarios a nombre del consultante o de quien corresponda, la que será enviada al correo electrónico indicado. Esta boleta puede presentarse a la Isapre o aseguradora para solicitar el reembolso, de acuerdo con las condiciones y coberturas de cada plan.', o: 5 },
  { q: '¿Cuál es el valor y cómo puedo pagar?', a: 'Las tarifas de cada sesión varían según el tipo de psicoterapia. La terapia individual, de pareja y familiar varían en costo según la modalidad: presencial u online (para más detalles puedes revisar la sección "Atención psicológica"). Se puede pagar mediante transferencia electrónica, con derecho a boleta para reembolsos. Una vez hecho el pago se solicita enviar el comprobante de pago vía Mail o whatsapp.', o: 6 },
  { q: '¿Qué ocurre si necesito reagendar o cancelar una sesión?', a: 'Para cancelar o reagendar una sesión, se solicita avisar con al menos 24 horas de anticipación. Si no se recibe aviso dentro de ese plazo, se cobrará el valor de la sesión reservada. En ese caso, será necesario coordinar una nueva hora según la disponibilidad de agenda.', o: 7 },
  { q: '¿Cómo agendar mi primera sesión?', a: 'Puedes agendar tu primera sesión escribiéndome directamente por WhatsApp: +56(9) 88841961 o al Correo: contacto@centroselves.cl. Te responderé a la brevedad para coordinar un horario.', o: 8 },
]

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    // Delete all existing FAQs
    await pool.query('DELETE FROM faqs')

    // Insert new FAQs
    let inserted = 0
    for (const faq of FAQS) {
      await pool.query(`
        INSERT INTO faqs (question, answer, "order", updated_at, created_at)
        VALUES ($1, $2, $3, NOW(), NOW())
      `, [faq.q, faq.a, faq.o])
      inserted++
    }

    await pool.end()

    return NextResponse.json({
      success: true,
      message: `✅ ${inserted} FAQs actualizadas. Refresca /preguntas-frecuentes`,
    })
  } catch (error: any) {
    await pool.end()
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
