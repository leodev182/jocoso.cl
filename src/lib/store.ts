export const whatsappLink = (message: string) => `https://wa.me/56997713581?text=${encodeURIComponent(message)}`;

export const STORE_PICKUP = {
  address: 'Padre Alonso de Ovalle 1060, local 139 (Mall Chino), Santiago, Región Metropolitana',
  hours: 'Lunes a viernes de 10:00 a 18:00 · Sábados de 10:00 a 16:00',
  whatsapp: whatsappLink('Hola, tengo una consulta sobre el retiro en tienda'),
};
