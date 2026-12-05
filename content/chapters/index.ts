import { genteraInversiones } from './gentera-inversiones';
import { genteraApartados } from './gentera-apartados';
import { genteraRecargas } from './gentera-recargas';
import { genteraPagoServicios } from './gentera-pago-de-servicios';
import { genteraHistorial } from './gentera-historial';
import { genteraRetiro } from './gentera-retiro';
import { genteraRecompensas } from './gentera-recompensas';
import { genteraNotificaciones } from './gentera-notificaciones';
import { genteraSeguridad } from './gentera-seguridad';
import { genteraArquitectura } from './gentera-arquitectura';
import { genteraDesignSystem } from './gentera-design-system';
import { aeromexicoChapters } from './aeromexico';

export type { ChapterContent, Screen, ScreenGroup } from './types';

export const chapters = [
  genteraInversiones,
  genteraApartados,
  genteraRecargas,
  genteraPagoServicios,
  genteraHistorial,
  genteraRetiro,
  genteraRecompensas,
  genteraNotificaciones,
  genteraSeguridad,
  genteraArquitectura,
  genteraDesignSystem,
  ...aeromexicoChapters,
];
