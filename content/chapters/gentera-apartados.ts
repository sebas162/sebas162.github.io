import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'apartados');

export const genteraApartados: ChapterContent = {
  project: 'gentera',
  slug: 'apartados',
  title: { es: 'Apartados', en: 'Savings goals' },
  tldr: {
    es: 'Rediseñé de punta a punta el ciclo de vida completo de una meta de ahorro: crearla, programarla, abonar, retirar, editar y eliminar, en iOS y Android, con cada regla de negocio convertida en un estado claro.',
    en: 'I redesigned the full lifecycle of a savings goal end to end: create, schedule, deposit, withdraw, edit and delete, on iOS and Android, with every business rule turned into a clear state.',
  },
  hero: [img('05-meta'), img('08-lista'), img('10-detalle')],
  context: [
    {
      es: 'Los apartados permiten separar dinero de la cuenta principal para una meta, como un carro o una televisión, sin perder acceso a él.',
      en: 'Savings goals let customers set money aside from their main account for a goal, like a car or a TV, without losing access to it.',
    },
    {
      es: 'El cliente puede abrir un apartado desde $0, ponerle nombre y meta, y programar abonos automáticos diarios, semanales, quincenales o mensuales.',
      en: 'Customers can open a goal from MXN 0, name it, set a target, and schedule automatic daily, weekly, biweekly or monthly deposits.',
    },
  ],
  problem: {
    es: 'Hacer que ahorrar fuera tan simple como transferir, en un producto con muchas reglas: máximo 10 apartados, tipos de cuenta que no lo permiten, cuentas bloqueadas, contrato que aceptar y saldos que validar en cada movimiento.',
    en: 'Making saving as simple as a transfer, in a product full of rules: a maximum of 10 goals, account types that don’t allow it, blocked accounts, a contract to accept and balances to validate on every movement.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Mapeé el ciclo de vida completo del apartado y todas sus ramas: creación con y sin monto inicial, ahorro programado, abonos, retiros, edición, eliminación y cada respuesta del sistema.',
      en: 'I mapped the goal’s full lifecycle and every branch: creating with or without an initial amount, scheduled saving, deposits, withdrawals, editing, deletion and every system response.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'Empezar sin barreras', en: 'Start with no barriers' },
      text: {
        es: 'El apartado se puede abrir desde $0 y la meta es opcional. Quitar el monto mínimo de entrada hace que crear el primer apartado tome unos cuantos pasos.',
        en: 'A goal can be opened from MXN 0 and the target is optional. Removing the entry minimum makes the first goal just a few steps away.',
      },
    },
    {
      title: { es: 'El ahorro trabaja solo', en: 'Saving that runs on its own' },
      text: {
        es: 'Integré el ahorro programado en la misma creación del apartado, con una explicación de cómo funciona y la opción de editarlo o cancelarlo cuando el cliente quiera.',
        en: 'I built scheduled saving into goal creation itself, with an explanation of how it works and the option to edit or cancel it at any time.',
      },
    },
    {
      title: { es: 'Todo el control en un solo lugar', en: 'All the control in one place' },
      text: {
        es: 'El detalle del apartado concentra abonar, retirar y editar, con sus últimos movimientos, para que el cliente administre su meta sin buscar en otras secciones.',
        en: 'The goal detail brings together deposit, withdraw and edit, with recent activity, so customers manage their goal without hunting through other sections.',
      },
    },
    {
      title: { es: 'Las reglas se explican, no se esconden', en: 'Rules are explained, not hidden' },
      text: {
        es: 'Cada límite del producto tiene su propio estado con la razón y el siguiente paso: tope de 10 apartados, cuenta bloqueada con llamada directa al call center, tipo de cuenta no permitido y saldo insuficiente con el monto máximo disponible.',
        en: 'Every product limit has its own state with the reason and the next step: the 10-goal cap, a blocked account with a direct call to support, a disallowed account type and insufficient balance showing the maximum available.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Crear un apartado', en: 'Create a goal' },
      text: {
        es: 'Del estado vacío al apartado creado, en pasos numerados con confirmación antes de mover dinero.',
        en: 'From the empty state to a created goal, in numbered steps with confirmation before any money moves.',
      },
      screens: [
        s('01-sin-apartados', 'Sin apartados activos', 'No active goals'),
        s('02-como-funcionan', 'Cómo funcionan los apartados', 'How savings goals work'),
        s('03-cuenta', 'Paso 1: cuenta de origen', 'Step 1: source account'),
        s('04-origen', 'Nombre y monto inicial', 'Name and initial amount'),
        s('05-meta', 'Meta y ahorro programado', 'Target and scheduled saving'),
        s('06-confirmar', 'Confirmar apartado', 'Confirm the goal'),
        s('07-exito', 'Apartado creado', 'Goal created'),
        s('08-lista', 'Mis apartados', 'My goals'),
      ],
    },
    {
      title: { es: 'Abonar y retirar', en: 'Deposit and withdraw' },
      text: {
        es: 'El dinero entra y sale del apartado con la misma estructura: monto, confirmación y comprobante.',
        en: 'Money goes in and out of a goal with the same structure: amount, confirmation and receipt.',
      },
      screens: [
        s('10-detalle', 'Detalle del apartado', 'Goal detail'),
        s('11-movimientos', 'Movimientos del apartado', 'Goal activity'),
        s('12-abonar', 'Abonar', 'Deposit'),
        s('13-confirmar-abono', 'Confirmar abono', 'Confirm deposit'),
        s('14-abono-ok', 'Abono realizado', 'Deposit completed'),
        s('15-retirar', 'Retirar', 'Withdraw'),
        s('16-confirmar-retiro', 'Confirmar retiro', 'Confirm withdrawal'),
        s('17-retiro-ok', 'Retiro realizado', 'Withdrawal completed'),
      ],
    },
    {
      title: { es: 'Editar, programar y eliminar', en: 'Edit, schedule and delete' },
      text: {
        es: 'El cliente ajusta su meta cuando quiera y, al eliminarla, el dinero regresa a su cuenta.',
        en: 'Customers adjust their goal whenever they want, and deleting it returns the money to their account.',
      },
      screens: [
        s('18-editar', 'Editar apartado', 'Edit goal'),
        s('19-editado', 'Cambios guardados', 'Changes saved'),
        s('20-programar', 'Cómo funciona programar el ahorro', 'How scheduled saving works'),
        s('21-eliminar', 'Confirmar eliminación', 'Confirm deletion'),
        s('22-eliminado', 'Apartado eliminado y saldo reintegrado', 'Goal deleted, balance returned'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Cada regla del producto y cada falla del sistema tiene un estado con salida clara.',
      en: 'Every product rule and every system failure has a state with a clear way forward.',
    },
    screens: [
      s('30-limite', 'Límite de 10 apartados', '10-goal limit reached'),
      s('31-bloqueada', 'Cuenta bloqueada: llamar al call center', 'Blocked account: call support'),
      s('32-tipo-cuenta', 'Tipo de cuenta no permitido', 'Account type not allowed'),
      s('33-saldo-insuficiente', 'Saldo insuficiente al retirar', 'Insufficient balance to withdraw'),
      s('34-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('35-sin-datos', 'No se pudieron cargar los datos', 'Data could not be loaded'),
      s('36-descartar', 'Descartar cambios', 'Discard changes'),
      s('37-error-eliminar', 'Error al eliminar', 'Error deleting'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, adaptada a los patrones de cada plataforma.',
      en: 'Every screen exists on iOS and Android, adapted to each platform’s patterns.',
    },
    pairs: [
      [s('01-sin-apartados', 'iOS: sin apartados', 'iOS: no goals'), s('40-android-sin-apartados', 'Android: sin apartados', 'Android: no goals')],
      [s('08-lista', 'iOS: mis apartados', 'iOS: my goals'), s('41-android-lista', 'Android: mis apartados', 'Android: my goals')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'El ciclo de vida completo del apartado quedó listo para desarrollo en ambas plataformas, con sus 8 estados alternos resueltos.',
      en: 'The goal’s full lifecycle was handed off ready for development on both platforms, with its 8 edge states resolved.',
    },
  ],
  learnings: [G.learning],
};
