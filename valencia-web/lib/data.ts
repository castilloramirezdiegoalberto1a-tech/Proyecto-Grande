export const WHATSAPP_NUMBER = "526861234567"; // TODO: reemplazar por el número real
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const dishes = [
  {
    id: "paella-valenciana",
    name: "Paella Valenciana",
    description:
      "La receta original: pollo, conejo, garrofón y judía verde, cocida a fuego lento en nuestra paellera de hierro hasta lograr el socarrat perfecto.",
    ingredients: ["Arroz bomba", "Pollo de rancho", "Conejo", "Garrofón", "Judía verde", "Azafrán español"],
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1600&auto=format&fit=crop",
    price: "Desde $320",
  },
  {
    id: "paella-mixta",
    name: "Paella Mixta",
    description:
      "Mar y tierra en un mismo bocado: camarón, calamar y mejillón junto a pollo y chorizo, sobre un arroz dorado con sofrito casero.",
    ingredients: ["Camarón", "Calamar", "Mejillón", "Pollo", "Chorizo español", "Pimiento morrón"],
    image: "https://images.unsplash.com/photo-1626100846395-3d0a5b8f6d1f?q=80&w=1600&auto=format&fit=crop",
    price: "Desde $360",
  },
  {
    id: "lasana-tradicional",
    name: "Lasaña Tradicional",
    description:
      "Capas de pasta fresca, ragú de res cocido por horas y bechamel casera, gratinada hasta obtener una costra dorada irresistible.",
    ingredients: ["Pasta fresca", "Ragú de res", "Bechamel casera", "Parmesano", "Mozzarella", "Albahaca"],
    image: "https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=1600&auto=format&fit=crop",
    price: "Desde $220",
  },
  {
    id: "lasana-especial",
    name: "Lasaña Especial de la Casa",
    description:
      "Nuestra versión de autor con champiñones salteados, espinaca fresca y tres quesos, para quienes buscan algo distinto a lo tradicional.",
    ingredients: ["Pasta fresca", "Champiñones", "Espinaca", "Tres quesos", "Nuez moscada", "Bechamel casera"],
    image: "https://images.unsplash.com/photo-1619740455993-9d7726ac48b8?q=80&w=1600&auto=format&fit=crop",
    price: "Desde $250",
  },
];

export const services = [
  {
    title: "Pedidos individuales",
    description: "Porciones listas para disfrutar en casa u oficina, el mismo sabor de nuestra cocina.",
    icon: "bowl",
  },
  {
    title: "Eventos",
    description: "Paella preparada en vivo para bodas, aniversarios y celebraciones especiales.",
    icon: "sparkles",
  },
  {
    title: "Reuniones familiares",
    description: "Charolas familiares pensadas para compartir en la mesa de tu casa.",
    icon: "home",
  },
  {
    title: "Empresas",
    description: "Servicio corporativo para juntas, comidas de fin de año y eventos de empresa.",
    icon: "briefcase",
  },
  {
    title: "Cumpleaños",
    description: "Menús especiales para hacer memorable la celebración de alguien querido.",
    icon: "cake",
  },
  {
    title: "Pedidos especiales",
    description: "Adaptamos porciones e ingredientes según tus necesidades y número de invitados.",
    icon: "star",
  },
];

export const testimonials = [
  {
    name: "Mariana Cordero",
    text:
      "La paella sabe exactamente como la que probé en Valencia. El socarrat estaba perfecto y el servicio para nuestro evento fue impecable.",
    rating: 5,
  },
  {
    name: "Roberto Elías",
    text:
      "Pedimos la lasaña especial para una reunión de trabajo y todos preguntaron de dónde era. Presentación y sabor de restaurante fino.",
    rating: 5,
  },
  {
    name: "Diana Fuentes",
    text:
      "Contratamos el servicio para 40 personas en un cumpleaños. Llegaron puntuales, la paella se preparó en vivo y fue el tema de la fiesta.",
    rating: 5,
  },
  {
    name: "Jorge Palafox",
    text:
      "Se nota el ingrediente fresco y la técnica tradicional. Ahora es nuestro lugar fijo para cada ocasión especial en la familia.",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "¿Hacen entregas a domicilio?",
    answer:
      "Sí, entregamos en Mexicali y alrededores. Escríbenos por WhatsApp con tu dirección y te confirmamos el tiempo estimado.",
  },
  {
    question: "¿Facturan?",
    answer:
      "Sí, contamos con facturación electrónica. Solo indícanos tus datos fiscales al momento de confirmar tu pedido.",
  },
  {
    question: "¿Preparan eventos y paella en vivo?",
    answer:
      "Sí, ofrecemos el servicio de paellero en vivo para bodas, cumpleaños y eventos corporativos, con paelleras de distintos tamaños según el número de invitados.",
  },
  {
    question: "¿Con cuánto tiempo debo pedir?",
    answer:
      "Para pedidos individuales, con 24 horas es suficiente. Para eventos, recomendamos reservar con al menos una semana de anticipación.",
  },
  {
    question: "¿Tienen opciones sin mariscos o vegetarianas?",
    answer:
      "Sí, preparamos paella valenciana sin mariscos y lasaña especial sin carne. Cuéntanos tus preferencias al pedir.",
  },
];

export const steps = [
  {
    label: "Selecciona",
    title: "Elige tu platillo",
    description: "Explora el menú y decide entre paella o lasaña, en porción individual o familiar.",
  },
  {
    label: "Escribe",
    title: "Escríbenos por WhatsApp",
    description: "Envíanos tu pedido, dirección y horario de entrega preferido.",
  },
  {
    label: "Confirma",
    title: "Confirmamos tu comanda",
    description: "Te confirmamos disponibilidad, tiempo de preparación y costo total.",
  },
  {
    label: "Disfruta",
    title: "Disfruta en casa",
    description: "Recibe tu pedido recién preparado y comparte la mesa como en Valencia.",
  },
];
