'use client';

import { useState } from 'react';

// Tipos de datos
interface BurgerItem {
  id: string;
  name: string;
  description: string[];
  priceSimple: number;
  priceDouble?: number;
  hasDouble: boolean;
  image: string;
}

interface CartItem {
  burgerId: string;
  burgerName: string;
  type: 'simple' | 'doble';
  quantity: number;
  price: number;
}

// Datos del menú
const menuItems: BurgerItem[] = [
  {
    id: 'drago',
    name: '🔥 DRAGO BURGER',
    image: '/DragoBurger.png',
    description: [
      'Pan brioche',
      'Carne smash 100 g',
      'Queso cheddar fundido',
      'Tocino crocante',
      'Pepinillos',
      'Mostaza & ketchup'
    ],
    priceSimple: 7900,
    priceDouble: 8900,
    hasDouble: true
  },
  {
    id: 'husky',
    name: '🐺 HUSKY BURGER',
    image: '/HuskyBurger.png',
    description: [
      'Pan brioche',
      'Carne smash 100 g',
      'Queso cheddar fundido',
      'Aros de cebolla crujientes',
      'Tocino ahumado',
      'BBQ'
    ],
    priceSimple: 7900,
    priceDouble: 8900,
    hasDouble: true
  },
  {
    id: 'classic',
    name: '⭐ HUSKY CLASSIC',
    image: '/HuskyClassic.png',
    description: [
      'Pan brioche',
      'Carne smash 100 g',
      'Queso cheddar',
      'Lechuga fresca',
      'Tomate',
      'Cebolla morada',
      'Mayonesa'
    ],
    priceSimple: 7900,
    priceDouble: 8900,
    hasDouble: true
  },
  {
    id: 'kids',
    name: '👶 DRAGO KIDS',
    image: '/DragoKids.png',
    description: [
      'Pan brioche',
      'Carne 80 g',
      'Queso cheddar'
    ],
    priceSimple: 5500,
    hasDouble: true
  }
];

export default function Home() {
  const [showMenu, setShowMenu] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  // Agregar o actualizar item en el carrito
  const updateCart = (burgerId: string, burgerName: string, type: 'simple' | 'doble', price: number, quantity: number) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.burgerId === burgerId && item.type === type
      );

      if (existingIndex >= 0) {
        const newCart = [...prevCart];
        
        if (quantity <= 0) {
          newCart.splice(existingIndex, 1);
        } else {
          newCart[existingIndex].quantity = quantity;
        }
        return newCart;
      } else if (quantity > 0) {
        return [...prevCart, { burgerId, burgerName, type, quantity: quantity, price }];
      }
      return prevCart;
    });
  };

  // Obtener cantidad de un item específico
  const getQuantity = (burgerId: string, type: 'simple' | 'doble'): number => {
    const item = cart.find(item => item.burgerId === burgerId && item.type === type);
    return item?.quantity || 0;
  };

  // Calcular total
  const getTotal = (): number => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Generar mensaje de WhatsApp
  const sendToWhatsApp = () => {
    let message = '🍔 *NUEVO PEDIDO - HUSKY DRAGO BURGERS*\n\n';
    
    cart.forEach(item => {
      message += `▪️ ${item.quantity}x ${item.burgerName} (${item.type.toUpperCase()})\n`;
      message += `   $${item.price.toLocaleString('es-CL')} c/u\n\n`;
    });
    
    message += `━━━━━━━━━━━━━━━\n`;
    message += `💰 *TOTAL: $${getTotal().toLocaleString('es-CL')}*\n\n`;
    message += `📍 Retiro en: Balmaceda 1669, Talagante`;
    
    const phoneNumber = '56939021206'; // REEMPLAZAR CON EL NÚMERO REAL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (!showMenu) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-drago-dark via-gray-900 to-drago-dark">
        <div className="text-center space-y-8 max-w-md">
          {/* Logo y título */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-display text-drago-gold tracking-wider animate-pulse">
              HUSKY<br/>DRAGO<br/>BURGERS
            </h1>
            <div className="w-24 h-1 bg-drago-orange mx-auto"></div>
          </div>

          {/* Eslogan */}
          <p className="text-xl text-gray-300 font-semibold">
            🍔 Las mejores hamburguesas de Talagante
          </p>

          {/* Información */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 space-y-3 border border-drago-gold/20">
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <span>📍</span>
              <span className="text-sm">Balmaceda 1669, Talagante</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <span>🕐</span>
              <span className="text-sm">Jueves a Sábado: 19:00 - 22:30</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <span>📱</span>
              <span className="text-sm">@dragoburgercl</span>
            </div>
          </div>

          {/* Botón principal */}
          <button
            onClick={() => setShowMenu(true)}
            className="btn-primary text-2xl w-full"
          >
            🍔 IR A PEDIR
          </button>

          {/* Banner de papas */}
          <div className="bg-drago-gold text-drago-dark px-4 py-3 rounded-lg font-bold text-sm">
            🍟 TODAS LAS HAMBURGUESAS INCLUYEN PAPAS FRITAS
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-drago-dark pb-32">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-drago-dark border-b border-drago-gold/30 shadow-xl">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-display text-drago-gold">HUSKY DRAGO BURGERS</h1>
            <button
              onClick={() => setShowMenu(false)}
              className="text-gray-400 hover:text-white text-sm"
            >
              ← Volver al inicio
            </button>
          </div>
        </div>
      </div>

      {/* Banner de precios */}
      <div className="bg-drago-gold text-drago-dark py-3 px-4 text-center">
        <p className="font-bold text-sm md:text-base">
          🍟 TODAS NUESTRAS HAMBURGUESAS INCLUYEN PAPAS FRITAS
        </p>
        <p className="font-bold text-lg md:text-xl mt-1">
          $7.900 SIMPLE | $8.900 DOBLE 👑
        </p>
      </div>

      {/* Menú */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-drago-orange/30 shadow-2xl"
          >
            {/* Header del item */}
            <div className="bg-drago-orange/20 px-4 py-3 border-b border-drago-orange/30">
              <h2 className="text-xl md:text-2xl font-bold text-drago-gold">
                {item.name}
              </h2>
            </div>

            {/* Contenido */}
            <div className="p-4 md:p-6">
              {/* Imagen de la hamburguesa */}
              <div className="mb-4 flex justify-center">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="rounded-lg max-h-48 object-cover shadow-lg"
                />
              </div>

              {/* Descripción */}
              <div className="mb-4">
                {item.description.map((line, index) => (
                  <p key={index} className="text-gray-300 text-sm md:text-base">
                    {line}
                  </p>
                ))}
              </div>

              {/* Opciones Simple */}
              <div className="flex items-center justify-between bg-gray-700/50 rounded-lg p-4 mb-3">
                <div>
                  <p className="text-white font-bold text-lg">SIMPLE</p>
                  <p className="text-drago-gold font-bold text-xl">
                    ${item.priceSimple.toLocaleString('es-CL')}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      const current = getQuantity(item.id, 'simple');
                      if (current > 0) updateCart(item.id, item.name, 'simple', item.priceSimple, current - 1);
                    }}
                    className="btn-remove"
                    disabled={getQuantity(item.id, 'simple') === 0}
                  >
                    -
                  </button>
                  <div className="quantity-display">
                    {getQuantity(item.id, 'simple')}
                  </div>
                  <button
                    onClick={() => {
                      const current = getQuantity(item.id, 'simple');
                      updateCart(item.id, item.name, 'simple', item.priceSimple, current + 1);
                    }}
                    className="btn-add"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Opciones Doble (solo para Drago Burger) */}
              {item.hasDouble && item.priceDouble && (
                <div className="flex items-center justify-between bg-gray-700/50 rounded-lg p-4">
                  <div>
                    <p className="text-white font-bold text-lg">DOBLE 👑</p>
                    <p className="text-drago-gold font-bold text-xl">
                      ${item.priceDouble.toLocaleString('es-CL')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        const current = getQuantity(item.id, 'doble');
                        if (current > 0) updateCart(item.id, item.name, 'doble', item.priceDouble!, current - 1);
                      }}
                      className="btn-remove"
                      disabled={getQuantity(item.id, 'doble') === 0}
                    >
                      -
                    </button>
                    <div className="quantity-display">
                      {getQuantity(item.id, 'doble')}
                    </div>
                    <button
                      onClick={() => {
                        const current = getQuantity(item.id, 'doble');
                        updateCart(item.id, item.name, 'doble', item.priceDouble!, current + 1);
                      }}
                      className="btn-add"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Información adicional */}
      <div className="max-w-4xl mx-auto px-4 pb-6">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-drago-gold/20">
          <h3 className="text-drago-gold font-bold text-lg mb-3">📍 Información del Local</h3>
          <div className="space-y-2 text-gray-300 text-sm">
            <p>📍 Dirección: Balmaceda 1669, Talagante</p>
            <p>🕐 Horario: Jueves a Sábado de 19:00 a 22:30</p>
            <p>📱 Instagram: @dragoburgercl</p>
          </div>
        </div>
      </div>

      {/* Botón flotante del carrito */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-drago-dark via-drago-dark to-transparent z-50">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => setShowCart(true)}
              className="w-full bg-drago-gold text-drago-dark font-bold py-4 px-6 rounded-xl shadow-2xl flex items-center justify-between text-lg hover:bg-yellow-500 transition-all transform hover:scale-105"
            >
              <span>🛒 Ver Pedido ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
              <span className="text-xl">${getTotal().toLocaleString('es-CL')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal del carrito */}
      {showCart && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
          <div className="bg-gray-900 w-full md:max-w-2xl md:rounded-2xl overflow-hidden shadow-2xl border-t-4 md:border-4 border-drago-gold max-h-[90vh] flex flex-col">
            {/* Header del modal */}
            <div className="bg-drago-gold text-drago-dark p-6">
              <h2 className="text-2xl font-display font-bold">🛒 TU PEDIDO</h2>
            </div>

            {/* Contenido scrolleable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <p className="font-bold text-white text-lg">{item.burgerName}</p>
                      <p className="text-drago-gold text-sm uppercase">{item.type}</p>
                    </div>
                    <p className="text-drago-gold font-bold text-lg">
                      ${item.price.toLocaleString('es-CL')}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-400 text-sm">Cantidad: {item.quantity}</p>
                    <p className="text-white font-bold">
                      ${(item.price * item.quantity).toLocaleString('es-CL')}
                    </p>
                  </div>
                </div>
              ))}

              {/* Total */}
              <div className="bg-drago-gold text-drago-dark rounded-lg p-6 mt-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold">TOTAL A PAGAR</span>
                  <span className="text-3xl font-display font-bold">
                    ${getTotal().toLocaleString('es-CL')}
                  </span>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 border border-drago-orange/30">
                <p className="text-gray-300 text-sm text-center">
                  📍 Retiro en Balmaceda 1669, Talagante<br />
                  🕐 Jueves a Sábado: 19:00 - 22:30
                </p>
              </div>
            </div>

            {/* Botones del modal */}
            <div className="p-6 space-y-3 border-t border-gray-800">
              <button
                onClick={sendToWhatsApp}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg flex items-center justify-center gap-3 text-lg transition-all transform hover:scale-105"
              >
                <span>📱</span>
                <span>ENVIAR AL WHATSAPP</span>
              </button>
              <button
                onClick={() => setShowCart(false)}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-xl transition-all"
              >
                Seguir Agregando
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
