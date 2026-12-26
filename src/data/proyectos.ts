import type { Language, LocalizedList, LocalizedText } from '../i18n/types';

export interface CaracteristicaDetalle {
    titulo: LocalizedText;
    descripcion: LocalizedList;
    imagenes: string[];
}

export interface SeccionCasoEstudio {
    titulo: LocalizedText;
    introduccion?: LocalizedText;
    caracteristicas: CaracteristicaDetalle[];
}

export interface Proyecto {
    id: number;
    slug: string;
    titulo: LocalizedText;
    descripcion: LocalizedText;
    tecnologias: string[];
    imagenPrincipal: string;
    imagenHover?: string;

    elReto?: LocalizedText;
    laSolucion?: LocalizedText;
    arquitecturaBackend?: LocalizedText;
    caracteristicasCliente?: LocalizedList;
    caracteristicasAdmin?: LocalizedList;

    casoEstudio?: SeccionCasoEstudio[];

    enlaceWeb?: string | null;
    githubFrontend?: string | null;
    githubBackend?: string | null;
}

export interface ProyectoLocalizado {
    id: number;
    slug: string;
    titulo: string;
    descripcion: string;
    tecnologias: string[];
    imagenPrincipal: string;
    imagenHover?: string;
    elReto?: string;
    laSolucion?: string;
    arquitecturaBackend?: string;
    caracteristicasCliente?: string[];
    caracteristicasAdmin?: string[];
    casoEstudio?: {
        titulo: string;
        introduccion?: string;
        caracteristicas: {
            titulo: string;
            descripcion: string[];
            imagenes: string[];
        }[];
    }[];
    enlaceWeb?: string | null;
    githubFrontend?: string | null;
    githubBackend?: string | null;
}

export function localizarProyecto(proyecto: Proyecto, lang: Language): ProyectoLocalizado {
    return {
        ...proyecto,
        titulo: proyecto.titulo[lang],
        descripcion: proyecto.descripcion[lang],
        elReto: proyecto.elReto?.[lang],
        laSolucion: proyecto.laSolucion?.[lang],
        arquitecturaBackend: proyecto.arquitecturaBackend?.[lang],
        caracteristicasCliente: proyecto.caracteristicasCliente?.[lang],
        caracteristicasAdmin: proyecto.caracteristicasAdmin?.[lang],
        casoEstudio: proyecto.casoEstudio?.map((seccion) => ({
            titulo: seccion.titulo[lang],
            introduccion: seccion.introduccion?.[lang],
            caracteristicas: seccion.caracteristicas.map((caracteristica) => ({
                titulo: caracteristica.titulo[lang],
                descripcion: caracteristica.descripcion[lang],
                imagenes: caracteristica.imagenes,
            })),
        })),
    };
}

export const misProyectos: Proyecto[] = [
    {
        id: 1,
        slug: "el-detallista",
        titulo: {
            es: "E-Commerce El Detallista",
            en: "E-Commerce El Detallista",
        },
        descripcion: {
            es: "Plataforma completa de ventas en producción y sistema operativo logístico. Incluye panel administrativo, gestión de inventario en tiempo real y módulo de direcciones con geolocalización satelital.",
            en: "Full production sales platform and logistics operating system. Includes an admin dashboard, real-time inventory management, and an addresses module with satellite geolocation.",
        },
        tecnologias: ["React", "TypeScript", "C# .NET API", "SQL Server"],
        imagenPrincipal: "/images/detallista-logo.jpg",
        imagenHover: "/images/detallista-hero.jpg",
        enlaceWeb: "https://www.eldetallistacotuisano.com",
        githubFrontend: null,
        githubBackend: null,

        casoEstudio: [
            {
                titulo: {
                    es: "La Experiencia del Cliente (B2C)",
                    en: "The Customer Experience (B2C)",
                },
                introduccion: {
                    es: "El enfoque principal del frontend fue reducir la fricción en el proceso de compra, adaptando lógicas de negocio complejas de un supermercado físico a una interfaz digital intuitiva.",
                    en: "The main frontend goal was to reduce friction in the purchasing process, adapting complex business logic from a physical supermarket into an intuitive digital interface.",
                },
                caracteristicas: [
                    {
                        titulo: {
                            es: "Catálogo Inteligente y Filtrado Dinámico",
                            en: "Smart Catalog and Dynamic Filtering",
                        },
                        descripcion: {
                            es: [
                                "Lógica Dual de Productos: Sistema de renderizado condicional para manejar productos con venta por unidades fraccionadas (ej. libras de carne o vegetales) frente a productos de unidad estándar.",
                                "Filtros Accionables: Categorías dinámicas alimentadas desde el panel administrativo, integrando filtros automáticos para ofertas, combos y especiales por volumen."
                            ],
                            en: [
                                "Dual Product Logic: Conditional rendering system to handle products sold in fractional units (e.g. pounds of meat or vegetables) versus standard-unit products.",
                                "Actionable Filters: Dynamic categories fed from the admin dashboard, including automatic filters for deals, combos, and volume specials."
                            ]
                        },
                        imagenes: ["/images/img-catalogo.jpg", "/images/img-categoria.jpg"]
                    },
                    {
                        titulo: {
                            es: "Fricción Cero en la Compra",
                            en: "Zero-Friction Checkout",
                        },
                        descripcion: {
                            es: [
                                "Accesibilidad Constante: Diseño de un botón de carrito flotante con indicador de estado en tiempo real, garantizando que el usuario nunca pierda de vista su intención de compra.",
                                "Motor de Cálculo Dinámico: Lógica de carrito que procesa cálculos instantáneos en el cliente, desglosando subtotales, ahorros por ofertas y retenciones de impuestos (ITBIS)."
                            ],
                            en: [
                                "Constant Accessibility: Floating cart button with a real-time status indicator, ensuring users never lose sight of their shopping intent.",
                                "Dynamic Calculation Engine: Client-side cart logic that computes totals instantly, breaking down subtotals, deal savings, and tax withholdings (ITBIS)."
                            ]
                        },
                        imagenes: ["/images/img-botoncarritoflotante.jpg", "/images/img-carrito.jpg"]
                    },
                    {
                        titulo: {
                            es: "Checkout y Logística de Última Milla",
                            en: "Checkout and Last-Mile Logistics",
                        },
                        descripcion: {
                            es: [
                                "Geolocalización de Alta Precisión: Mapas interactivos que capturan las coordenadas exactas (Lat/Lng) del usuario y se inyectan en la base de datos para trazar la ruta directa del repartidor.",
                                "Gestión Inteligente de Pagos: Lógica condicional en el formulario. Si selecciona 'Efectivo', el sistema exige ingresar con cuánto pagará para calcular la devuelta. Si es 'Tarjeta', detona una alerta logística para despachar el Verifone."
                            ],
                            en: [
                                "High-Precision Geolocation: Interactive maps capture exact user coordinates (Lat/Lng) and store them in the database to plot the delivery route directly.",
                                "Smart Payment Handling: Conditional form logic. Selecting 'Cash' requires entering the amount tendered to compute change; selecting 'Card' triggers a logistics alert to dispatch the Verifone terminal."
                            ]
                        },
                        imagenes: ["/images/img-checkout.jpg", "/images/img-checkout2.jpg"]
                    },
                    {
                        titulo: {
                            es: "Ecosistema del Usuario",
                            en: "User Ecosystem",
                        },
                        descripcion: {
                            es: [
                                "Retención y Autogestión: Panel centralizado donde el cliente administra su historial de pedidos, listas recurrentes y una libreta de direcciones con soporte de reubicación manual de pines en el mapa."
                            ],
                            en: [
                                "Retention and Self-Service: Centralized panel where customers manage order history, recurring lists, and an address book with manual map-pin repositioning."
                            ]
                        },
                        imagenes: ["/images/img-cuenta-datosusurios.jpg", "/images/img-login.jpg", "/images/img-loginregistro.jpg"]
                    }
                ]
            },
            {
                titulo: {
                    es: "El Motor Administrativo (B2B Operativo)",
                    en: "The Administrative Engine (B2B Operations)",
                },
                introduccion: {
                    es: "El backend y el panel de control fueron estructurados para darle al supermercado control total sobre su catálogo y coordinar el flujo de trabajo interno.",
                    en: "The backend and control panel were structured to give the supermarket full control over its catalog and coordinate internal workflows.",
                },
                caracteristicas: [
                    {
                        titulo: {
                            es: "Gestión de Catálogo e Inventario",
                            en: "Catalog and Inventory Management",
                        },
                        descripcion: {
                            es: [
                                "Panel de Control Centralizado: Interfaz CRUD completa para que la gerencia gestione inventario, ajuste precios en tiempo real y controle la visibilidad pública de los productos según el stock."
                            ],
                            en: [
                                "Centralized Dashboard: Full CRUD interface for management to handle inventory, adjust prices in real time, and control public product visibility based on stock."
                            ]
                        },
                        imagenes: ["/images/img-paneladministrador-inventario.jpg"]
                    },
                    {
                        titulo: {
                            es: "Arquitectura de Roles Operativos (RBAC)",
                            en: "Operational Role Architecture (RBAC)",
                        },
                        descripcion: {
                            es: [
                                "Control de Acceso Basado en Roles: Creación de perfiles estrictos para Pickers (almacenistas) y Deliveries (repartidores).",
                                "Auditoría Operativa: Módulo para registrar nuevos empleados, auditar su estado y activar/desactivar sus accesos instantáneamente."
                            ],
                            en: [
                                "Role-Based Access Control: Strict profiles for Pickers (warehouse staff) and Deliveries (couriers).",
                                "Operational Auditing: Module to register new employees, audit their status, and enable or disable access instantly."
                            ]
                        },
                        imagenes: ["/images/img-paneladministrador-registroempleado.jpg", "/images/img-paneladministrador-gestionpersonal.jpg"]
                    },
                    {
                        titulo: {
                            es: "Auditoría y Despacho de Pedidos",
                            en: "Order Auditing and Dispatch",
                        },
                        descripcion: {
                            es: [
                                "Dashboard Operativo: Consola de monitoreo con filtros de estado (Activos, En Camino, Entregados). Otorga a la gerencia una vista panorámica de la asignación de personal por cada orden."
                            ],
                            en: [
                                "Operational Dashboard: Monitoring console with status filters (Active, On the Way, Delivered), giving management an overview of staff assignment per order."
                            ]
                        },
                        imagenes: ["/images/img-paneladministrador-gestiopedidos.jpg"]
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        slug: "sanapi-movil",
        titulo: {
            es: "SanApi: Gestión de Ahorros",
            en: "SanApi: Savings Management",
        },
        descripcion: {
            es: "Aplicación móvil nativa para la administración automatizada de fondos de ahorro colaborativo (San). Arquitectura cliente-servidor con reglas de negocio estrictas.",
            en: "Native mobile application for the automated administration of collaborative savings funds (San). Client-server architecture with strict business rules.",
        },
        tecnologias: ["Flutter", "Dart", "C# .NET API", "SQL Server"],
        imagenPrincipal: "/images/sanapi-logo.jpg",
        imagenHover: "/images/sanapi-hero.jpg",
        elReto: {
            es: "Digitalizar y estructurar el modelo tradicional de ahorro dominicano ('San'). El desafío consistía en crear un sistema escalable que permitiera a los organizadores crear grupos, gestionar participantes mediante invitaciones y administrar turnos, eliminando la fricción y el desorden del control manual.",
            en: "Digitize and structure the traditional Dominican savings model ('San'). The challenge was to build a scalable system allowing organizers to create groups, manage participants via invitations, and administer turns, eliminating the friction and disorganization of manual tracking.",
        },
        laSolucion: {
            es: "Desarrollé una aplicación móvil nativa en Flutter respaldada por una API REST robusta construida desde cero en C# .NET. Toda la lógica de negocio, validación de turnos y control de estados reside en el backend, garantizando la seguridad y consistencia de los datos financieros de los usuarios.",
            en: "I developed a native Flutter mobile app backed by a robust REST API built from scratch in C# .NET. All business logic, turn validation, and state control reside in the backend, ensuring the security and consistency of users' financial data.",
        },
        arquitecturaBackend: {
            es: "API en C# .NET encargada de la autenticación segura, generación de códigos de invitación únicos y manejo de máquinas de estado para las 'salas' (bloqueando modificaciones estructurales una vez que el ciclo de ahorro ha iniciado).",
            en: "C# .NET API handling secure authentication, unique invitation code generation, and state machines for 'rooms' (locking structural changes once the savings cycle has started).",
        },
        caracteristicasCliente: {
            es: [
                "Sistema de 'Salas' aisladas con códigos de invitación y flujo de aprobación.",
                "Participación simultánea en múltiples grupos de ahorro interactivos.",
                "Autenticación y gestión de perfiles de usuario."
            ],
            en: [
                "Isolated 'Room' system with invitation codes and an approval flow.",
                "Simultaneous participation in multiple interactive savings groups.",
                "Authentication and user profile management."
            ]
        },
        caracteristicasAdmin: {
            es: [
                "Control total de la sala: alteración de turnos, admisión y eliminación de usuarios (fase de preparación).",
                "Bloqueo automático de reglas de negocio al cambiar el estado a 'Iniciado'.",
                "Módulo de validación de comprobantes y conciliación de pagos (Fase de integración)."
            ],
            en: [
                "Full room control: editing turns, admitting and removing users (preparation phase).",
                "Automatic locking of business rules when the state changes to 'Started'.",
                "Receipt validation and payment reconciliation module (integration phase)."
            ]
        },
        enlaceWeb: null,
        githubFrontend: "https://github.com/kuroashi-Alcantara/app_san_movil.git",
        githubBackend: "https://github.com/kuroashi-Alcantara/SanApi.git"
    },
    {
        id: 3,
        slug: "fastfood-inventory-pos",
        titulo: {
            es: "FastFood Inventory & POS",
            en: "FastFood Inventory & POS",
        },
        descripcion: {
            es: "Sistema de escritorio offline-first para punto de venta e inventario en pequeños negocios de comida rápida. Incluye stock opcional, historial detallado y empaquetado instalable en Windows con datos persistentes.",
            en: "Offline-first Windows desktop point-of-sale and inventory system for small fast-food businesses. Features optional stock tracking, detailed sales history, and a self-contained installer with persistent data storage.",
        },
        tecnologias: ["C#", ".NET 8", "WinForms", "SQLite", "Inno Setup"],
        imagenPrincipal: "/images/fastfood-logo.png",
        imagenHover: "/images/fastfood-pos.png",
        enlaceWeb: null,
        githubFrontend: "https://github.com/kuroashi-Alcantara/fastfood-inventory-pos",
        githubBackend: null,

        casoEstudio: [
            {
                titulo: {
                    es: "Punto de Venta",
                    en: "Point of Sale",
                },
                introduccion: {
                    es: "Flujo rápido de caja diseñado para operar sin conexión en pequeños negocios de comida rápida.",
                    en: "Fast checkout flow designed to run offline in small fast-food businesses.",
                },
                caracteristicas: [
                    {
                        titulo: {
                            es: "Caja y métodos de pago",
                            en: "Checkout and Payment Methods",
                        },
                        descripcion: {
                            es: [
                                "Filtros por categoría y búsqueda en tiempo real para localizar productos al instante.",
                                "Carrito con cálculo automático de totales y selección de métodos de pago: Efectivo, Transferencia y Tarjeta.",
                                "Cálculo automático de devuelta: dejar el campo de pago vacío procesa el pago exacto.",
                                "Resumen diario de ventas para consultar el cierre del día."
                            ],
                            en: [
                                "Category filters and real-time search to locate products instantly.",
                                "Shopping cart with automatic total calculation and payment methods: Cash, Transfer, and Card.",
                                "Automatic change calculation: leaving the payment field empty processes the exact amount.",
                                "Daily sales summary to review the day's totals."
                            ]
                        },
                        imagenes: ["/images/fastfood-pos.png"]
                    }
                ]
            },
            {
                titulo: {
                    es: "Inventario y Categorías",
                    en: "Inventory and Categories",
                },
                introduccion: {
                    es: "Administración del catálogo con control de stock opcional según las necesidades de cada producto.",
                    en: "Catalog management with optional stock tracking tailored to each product.",
                },
                caracteristicas: [
                    {
                        titulo: {
                            es: "CRUD de productos y categorías",
                            en: "Products and Categories CRUD",
                        },
                        descripcion: {
                            es: [
                                "CRUD completo de productos y categorías con seguimiento de stock opcional por producto (ControlaStock), mostrando «—» cuando no aplica.",
                                "Baja lógica y reactivación segura de elementos deshabilitados."
                            ],
                            en: [
                                "Full CRUD for products and categories with optional per-product stock tracking (ControlaStock), displaying \"—\" when not applicable.",
                                "Soft delete and safe reactivation of disabled items."
                            ]
                        },
                        imagenes: ["/images/fastfood-inventory.png"]
                    }
                ]
            },
            {
                titulo: {
                    es: "Historial de Ventas y Persistencia Segura",
                    en: "Sales History and Reliable Persistence",
                },
                caracteristicas: [
                    {
                        titulo: {
                            es: "Historial, migración y despliegue",
                            en: "History, Migration, and Deployment",
                        },
                        descripcion: {
                            es: [
                                "Filtros por rango de fechas, totales desglosados por método de pago y vista maestro-detalle que conserva el precio histórico cobrado en cada venta.",
                                "Persistencia local en %LocalAppData%\\FastFoodPOS\\ con migración automática única (deshabilitando el pooling y limpiando handles de SQLite antes de mover el archivo).",
                                "Empaquetado self-contained de .NET 8 con Inno Setup 7 y AppId fijo para actualizar encima sin perder ventas."
                            ],
                            en: [
                                "Date-range filters, totals broken down by payment method, and a master-detail view that preserves the historical price charged on every sale.",
                                "Local persistence under %LocalAppData%\\FastFoodPOS\\ with a one-time automatic migration (disabling pooling and clearing SQLite handles before moving the file).",
                                "Self-contained .NET 8 packaging with Inno Setup 7 and a fixed AppId so updates install on top without losing sales."
                            ]
                        },
                        imagenes: ["/images/fastfood-history.png"]
                    }
                ]
            }
        ]
    }
];
