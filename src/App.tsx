import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutGrid,
  Package,
  Calculator,
  Beer,
  Wine,
  Martini,
  CupSoda,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Search,
  DollarSign,
  CreditCard,
  Smartphone,
  Receipt,
  Clock,
  RotateCcw,
  Download,
  Upload,
  Printer,
  Edit3,
  X,
  ShoppingBag,
  Sparkles,
  FileText,
  Box,
  Layers
} from 'lucide-react';

// ==========================================
// DATOS INICIALES PRECARGADOS (SOLO BEBIDAS - BAR COLOMBIA)
// ==========================================

const INITIAL_PRODUCTS = [
  // Cervezas Nacionales
  { id: 'p_aguila_orig', name: 'Águila Original', category: 'Cervezas Nacionales', unitsPerBox: 30, price: 5000, boxPrice: 135000, boxCost: 78000, stock: 95, minBoxes: 2 },
  { id: 'p_aguila_light', name: 'Águila Light', category: 'Cervezas Nacionales', unitsPerBox: 30, price: 5000, boxPrice: 135000, boxCost: 78000, stock: 72, minBoxes: 2 },
  { id: 'p_costena', name: 'Costeña', category: 'Cervezas Nacionales', unitsPerBox: 30, price: 5000, boxPrice: 135000, boxCost: 76000, stock: 60, minBoxes: 2 },
  { id: 'p_aguila_negra', name: 'Águila Negra', category: 'Cervezas Nacionales', unitsPerBox: 30, price: 5500, boxPrice: 145000, boxCost: 82000, stock: 45, minBoxes: 1 },
  { id: 'p_costenita', name: 'Costeñita', category: 'Cervezas Nacionales', unitsPerBox: 38, price: 4000, boxPrice: 135000, boxCost: 74000, stock: 88, minBoxes: 2 },

  // Cervezas Importadas (24 und = 4 six-packs)
  { id: 'p_modelo', name: 'Cerveza Modelo Especial', category: 'Cervezas Importadas', unitsPerBox: 24, price: 9500, boxPrice: 210000, boxCost: 128000, stock: 48, minBoxes: 1 },
  { id: 'p_stella', name: 'Stella Artois', category: 'Cervezas Importadas', unitsPerBox: 24, price: 9500, boxPrice: 210000, boxCost: 130000, stock: 36, minBoxes: 1 },

  // Cocteles y Mistic
  { id: 'p_mistic', name: 'Mistic (Botella)', category: 'Cocteles y Mistic', unitsPerBox: 24, price: 11000, boxPrice: 240000, boxCost: 144000, stock: 54, minBoxes: 1 },
  { id: 'p_margarita', name: 'Margarita Clásica / Maracuyá', category: 'Cocteles y Mistic', unitsPerBox: 1, price: 24000, boxPrice: 24000, boxCost: 8500, stock: 30, minBoxes: 5 },
  { id: 'p_mojito', name: 'Mojito Cubano', category: 'Cocteles y Mistic', unitsPerBox: 1, price: 22000, boxPrice: 22000, boxCost: 7500, stock: 30, minBoxes: 5 },
  { id: 'p_cubalibre', name: 'Cuba Libre', category: 'Cocteles y Mistic', unitsPerBox: 1, price: 20000, boxPrice: 20000, boxCost: 7000, stock: 25, minBoxes: 5 },

  // Licores / Listos para tomar
  { id: 'p_smirnoff', name: 'Smirnoff Ice', category: 'Licores / Listos para tomar', unitsPerBox: 24, price: 11000, boxPrice: 240000, boxCost: 148000, stock: 42, minBoxes: 1 },
  { id: 'p_like', name: 'Like (Botella / Lata)', category: 'Licores / Listos para tomar', unitsPerBox: 24, price: 9000, boxPrice: 195000, boxCost: 118000, stock: 50, minBoxes: 1 },
  { id: 'p_aguardiente_750', name: 'Botella Aguardiente Antioqueño (750ml)', category: 'Licores / Listos para tomar', unitsPerBox: 12, price: 95000, boxPrice: 1080000, boxCost: 624000, stock: 14, minBoxes: 1 },
  { id: 'p_ron_750', name: 'Botella Ron Medellín Añejo (750ml)', category: 'Licores / Listos para tomar', unitsPerBox: 12, price: 105000, boxPrice: 1180000, boxCost: 672000, stock: 10, minBoxes: 1 },

  // Sin Alcohol
  { id: 'p_agua', name: 'Agua Botella Cristal', category: 'Sin Alcohol', unitsPerBox: 24, price: 4000, boxPrice: 85000, boxCost: 34000, stock: 62, minBoxes: 1 },
  { id: 'p_gatorade', name: 'Gatorade (500ml)', category: 'Sin Alcohol', unitsPerBox: 12, price: 6500, boxPrice: 72000, boxCost: 42000, stock: 10, minBoxes: 1 }, // Stock bajo intencional para alerta
];

const INITIAL_SPOTS = [
  // Mesas
  { id: 'm1', name: 'Mesa 1', type: 'table', capacity: 4 },
  { id: 'm2', name: 'Mesa 2', type: 'table', capacity: 4 },
  { id: 'm3', name: 'Mesa 3', type: 'table', capacity: 2 },
  { id: 'm4', name: 'Mesa 4', type: 'table', capacity: 6 },
  { id: 'm5', name: 'Mesa 5', type: 'table', capacity: 4 },
  { id: 'm6', name: 'Mesa 6', type: 'table', capacity: 4 },
  { id: 'm7', name: 'Mesa 7', type: 'table', capacity: 8 },
  { id: 'm8', name: 'Mesa 8', type: 'table', capacity: 2 },
  { id: 'm9', name: 'Mesa 9 VIP', type: 'table', capacity: 6 },
  { id: 'm10', name: 'Mesa 10 Terraza', type: 'table', capacity: 4 },
  // Barra
  { id: 'b_direct', name: 'Venta Directa Barra', type: 'bar_express', capacity: 1 },
  { id: 'b1', name: 'Puesto Barra 1', type: 'bar', capacity: 1 },
  { id: 'b2', name: 'Puesto Barra 2', type: 'bar', capacity: 1 },
  { id: 'b3', name: 'Puesto Barra 3', type: 'bar', capacity: 1 },
];

const CATEGORIES = [
  { id: 'Todas', label: 'Todas', icon: Sparkles },
  { id: 'Cervezas Nacionales', label: 'Cervezas Nacionales', icon: Beer },
  { id: 'Cervezas Importadas', label: 'Cervezas Importadas', icon: Beer },
  { id: 'Cocteles y Mistic', label: 'Cocteles y Mistic', icon: Martini },
  { id: 'Licores / Listos para tomar', label: 'Licores / Listos', icon: Wine },
  { id: 'Sin Alcohol', label: 'Sin Alcohol', icon: CupSoda },
];

// Formateador de moneda colombiana ($ COP)
const formatCOP = (amount) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

// Formateador de hora corta
const formatTime = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
};

// Utilidad para descomponer unidades totales en Cajas y Unidades sueltas
const getBoxesAndLoose = (totalUnits, unitsPerBox) => {
  const factor = Math.max(1, Number(unitsPerBox) || 1);
  if (factor === 1) {
    return { boxes: 0, loose: totalUnits, isSingleUnitProduct: true };
  }
  const boxes = Math.floor(totalUnits / factor);
  const loose = totalUnits % factor;
  return { boxes, loose, isSingleUnitProduct: false };
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function App() {
  // Navegación principal: 'pos' | 'inventory' | 'cash'
  const [activeTab, setActiveTab] = useState('pos');

  // Estado persistente: Productos / Inventario (v2 para evitar conflictos con catálogo anterior con comidas)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('barmaster_v2_products');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Estado persistente: Órdenes activas por mesa/barra
  const [activeOrders, setActiveOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('barmaster_v2_active_orders');
      if (saved) return JSON.parse(saved);
      return {};
    } catch {
      return {};
    }
  });

  // Estado persistente: Datos del turno de caja
  const [shiftData, setShiftData] = useState(() => {
    try {
      const saved = localStorage.getItem('barmaster_v2_shift');
      if (saved) return JSON.parse(saved);
      return {
        openedAt: new Date().toISOString(),
        initialCash: 0,
        sales: [],
        expenses: [],
      };
    } catch {
      return {
        openedAt: new Date().toISOString(),
        initialCash: 0,
        sales: [],
        expenses: [],
      };
    }
  });

  const [shiftHistory, setShiftHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('barmaster_v1_shift_history') || '[]');
    } catch {
      return [];
    }
  });

  // Guardar en localStorage automáticamente
  useEffect(() => {
    try {
      localStorage.setItem('barmaster_v2_products', JSON.stringify(products));
    } catch (e) {
      console.error('Error guardando productos:', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('barmaster_v2_active_orders', JSON.stringify(activeOrders));
    } catch (e) {
      console.error('Error guardando órdenes:', e);
    }
  }, [activeOrders]);

  useEffect(() => {
    try {
      localStorage.setItem('barmaster_v2_shift', JSON.stringify(shiftData));
    } catch (e) {
      console.error('Error guardando caja:', e);
    }
  }, [shiftData]);

  useEffect(() => {
    try {
      localStorage.setItem('barmaster_v1_shift_history', JSON.stringify(shiftHistory));
    } catch (e) {
      console.error('Error guardando historial de turnos:', e);
    }
  }, [shiftHistory]);

  // Estados UI generales
  const [selectedSpotId, setSelectedSpotId] = useState('b_direct');
  const [posCategory, setPosCategory] = useState('Todas');
  const [posSearch, setPosSearch] = useState('');
  const [toast, setToast] = useState(null);

  // Modales
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [noteModalItem, setNoteModalItem] = useState(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [closeShiftReportOpen, setCloseShiftReportOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const backupInputRef = useRef(null);

  // Notificación flotante tipo Toast
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  // Empezar desde cero en este navegador.
  const handleResetDemoData = () => {
    setProducts([]);
    setActiveOrders({});
    setShiftData({
      openedAt: new Date().toISOString(),
      initialCash: 0,
      sales: [],
      expenses: [],
    });
    setShiftHistory([]);
    setSelectedSpotId('b_direct');
    setResetConfirmOpen(false);
    showToast('Datos borrados. Puedes cargar el inventario real.');
  };

  const handleExportBackup = () => {
    const backup = {
      format: 'barmaster-pos-backup',
      version: 2,
      exportedAt: new Date().toISOString(),
      products,
      activeOrders,
      shiftData,
      shiftHistory,
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `barmaster-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Copia de seguridad descargada. Guárdala fuera de este computador.');
  };

  const handleImportBackup = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      const validOrders = backup.activeOrders && typeof backup.activeOrders === 'object' && !Array.isArray(backup.activeOrders) &&
        Object.values(backup.activeOrders).every((order) => order && Array.isArray(order.items));
      const validShift = backup.shiftData && Array.isArray(backup.shiftData.sales) && Array.isArray(backup.shiftData.expenses);
      const validProducts = Array.isArray(backup.products) && backup.products.every((product) => product?.id && product?.name);
      const validHistory = backup.version === 1 || (Array.isArray(backup.shiftHistory) && backup.shiftHistory.every((record) => record?.shiftData && Array.isArray(record.shiftData.sales)));
      if (backup.format !== 'barmaster-pos-backup' || ![1, 2].includes(backup.version) || !validProducts || !validOrders || !validShift || !validHistory) {
        throw new Error('El archivo no tiene un respaldo válido de BarMaster POS.');
      }
      setProducts(backup.products);
      setActiveOrders(backup.activeOrders);
      setShiftData(backup.shiftData);
      setShiftHistory(backup.shiftHistory || []);
      setSelectedSpotId('b_direct');
      showToast('Respaldo restaurado correctamente.');
    } catch (error) {
      showToast(error.message || 'No se pudo leer el respaldo.', 'error');
    } finally {
      event.target.value = '';
    }
  };

  // ==========================================
  // LÓGICA DEL MÓDULO POS (MESAS Y BARRA)
  // ==========================================

  const selectedSpot = useMemo(
    () => INITIAL_SPOTS.find((s) => s.id === selectedSpotId) || INITIAL_SPOTS[0],
    [selectedSpotId]
  );

  const currentOrder = activeOrders[selectedSpotId] || null;

  const currentOrderTotal = useMemo(() => {
    if (!currentOrder || !currentOrder.items) return 0;
    return currentOrder.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [currentOrder]);

  // Calcular cuánto stock está comprometido en comandas abiertas
  const reservedStockMap = useMemo(() => {
    const map = {};
    Object.values(activeOrders).forEach((order) => {
      order.items.forEach((item) => {
        map[item.productId] = (map[item.productId] || 0) + item.qty;
      });
    });
    return map;
  }, [activeOrders]);

  // Agregar producto por cantidad (1 und, Balde x6, Caja completa)
  const addProductToOrder = (product, quantityToAdd = 1, isBoxSale = false) => {
    const reserved = reservedStockMap[product.id] || 0;
    const available = product.stock - reserved;

    if (available < quantityToAdd) {
      showToast(
        available <= 0
          ? `Sin stock disponible de ${product.name}`
          : `Solo quedan ${available} unidades disponibles de ${product.name}`,
        'error'
      );
      return;
    }

    // Si es venta por caja completa y tiene precio especial de caja, calculamos precio unitario prorrateado o usamos precio normal
    const effectiveUnitPrice =
      isBoxSale && product.boxPrice && product.unitsPerBox > 1
        ? Math.round(product.boxPrice / product.unitsPerBox)
        : product.price;

    const noteTag = isBoxSale
      ? `Caja x${product.unitsPerBox}`
      : quantityToAdd === 6
      ? 'Balde x6'
      : '';

    setActiveOrders((prev) => {
      const existingOrder = prev[selectedSpotId] || {
        openedAt: new Date().toISOString(),
        items: [],
      };

      const itemIdx = existingOrder.items.findIndex(
        (i) =>
          i.productId === product.id &&
          i.price === effectiveUnitPrice &&
          (i.note || '') === noteTag
      );

      let updatedItems;
      if (itemIdx > -1) {
        updatedItems = [...existingOrder.items];
        updatedItems[itemIdx] = {
          ...updatedItems[itemIdx],
          qty: updatedItems[itemIdx].qty + quantityToAdd,
        };
      } else {
        updatedItems = [
          ...existingOrder.items,
          {
            productId: product.id,
            name: product.name,
            price: effectiveUnitPrice,
            qty: quantityToAdd,
            note: noteTag,
          },
        ];
      }

      return {
        ...prev,
        [selectedSpotId]: {
          ...existingOrder,
          items: updatedItems,
        },
      };
    });

    if (quantityToAdd > 1) {
      showToast(
        `+${quantityToAdd} ${product.name} (${isBoxSale ? 'Caja' : 'Balde'}) agregados a ${selectedSpot.name}`
      );
    }
  };

  const updateOrderItemQty = (index, delta) => {
    if (!currentOrder) return;
    const targetItem = currentOrder.items[index];
    if (!targetItem) return;

    if (delta > 0) {
      const prod = products.find((p) => p.id === targetItem.productId);
      const reserved = reservedStockMap[targetItem.productId] || 0;
      if (prod && prod.stock - reserved < delta) {
        showToast(`Stock máximo alcanzado para ${targetItem.name}`, 'error');
        return;
      }
    }

    setActiveOrders((prev) => {
      const order = prev[selectedSpotId];
      if (!order) return prev;
      const newItems = [...order.items];
      const newQty = newItems[index].qty + delta;

      if (newQty <= 0) {
        newItems.splice(index, 1);
      } else {
        newItems[index] = { ...newItems[index], qty: newQty };
      }

      if (newItems.length === 0) {
        const copy = { ...prev };
        delete copy[selectedSpotId];
        return copy;
      }

      return {
        ...prev,
        [selectedSpotId]: {
          ...order,
          items: newItems,
        },
      };
    });
  };

  const saveItemNote = (index, noteText) => {
    setActiveOrders((prev) => {
      const order = prev[selectedSpotId];
      if (!order) return prev;
      const newItems = [...order.items];
      newItems[index] = { ...newItems[index], note: noteText.trim() };
      return {
        ...prev,
        [selectedSpotId]: {
          ...order,
          items: newItems,
        },
      };
    });
    setNoteModalItem(null);
    showToast('Nota actualizada en la comanda');
  };

  const clearCurrentOrder = () => {
    setActiveOrders((prev) => {
      const copy = { ...prev };
      delete copy[selectedSpotId];
      return copy;
    });
    showToast(`Comanda de ${selectedSpot.name} vaciada`);
  };

  // Finalizar cobro y descontar inventario en unidades (recalculando cajas automáticamente)
  const handleCompletePayment = ({ paymentMethod, tipAmount }) => {
    if (!currentOrder || currentOrder.items.length === 0) return;

    const subtotal = currentOrderTotal;
    const total = subtotal + tipAmount;
    const itemsCount = currentOrder.items.reduce((acc, i) => acc + i.qty, 0);

    // 1. Descontar del inventario real
    setProducts((prevProducts) =>
      prevProducts.map((prod) => {
        const soldQty = currentOrder.items
          .filter((i) => i.productId === prod.id)
          .reduce((sum, i) => sum + i.qty, 0);
        if (soldQty > 0) {
          return { ...prod, stock: Math.max(0, prod.stock - soldQty) };
        }
        return prod;
      })
    );

    // 2. Registrar la venta en el turno de caja
    const newSale = {
      id: `V-${1000 + shiftData.sales.length + 1}`,
      spotName: selectedSpot.name,
      itemsCount,
      subtotal,
      tip: tipAmount,
      total,
      paymentMethod,
      timestamp: new Date().toISOString(),
    };

    setShiftData((prev) => ({
      ...prev,
      sales: [newSale, ...prev.sales],
    }));

    // 3. Liberar la mesa o puesto de barra
    setActiveOrders((prev) => {
      const copy = { ...prev };
      delete copy[selectedSpotId];
      return copy;
    });

    setCheckoutModalOpen(false);
    showToast(`¡Pago registrado! ${selectedSpot.name} cobrada por ${formatCOP(total)}`);
  };

  // Eliminar producto del inventario
  const handleConfirmDeleteProduct = () => {
    if (!deletingProduct) return;
    const isInActiveOrder = Object.values(activeOrders).some((order) =>
      order.items.some((i) => i.productId === deletingProduct.id)
    );
    if (isInActiveOrder) {
      showToast(
        'No puedes eliminar un producto que está cargado en una mesa abierta.',
        'error'
      );
      setDeletingProduct(null);
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id));
    showToast(`Producto "${deletingProduct.name}" eliminado del inventario`);
    setDeletingProduct(null);
  };

  // Alertas de inventario bajo (en cajas o unidades mínimas)
  const lowStockCount = useMemo(
    () =>
      products.filter((p) => {
        const minUnits = (p.minBoxes || 1) * (p.unitsPerBox || 1);
        return p.stock <= minUnits;
      }).length,
    [products]
  );

  // ==========================================
  // RENDERIZADO DE LA INTERFAZ PRINCIPAL
  // ==========================================

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-100 flex flex-col font-sans pb-20 md:pb-0 selection:bg-amber-500/30 selection:text-amber-200">
      {/* BARRA SUPERIOR DE NAVEGACIÓN */}
      <header className="bg-[#14171d] border-b border-slate-800/90 sticky top-0 z-30 px-3 sm:px-5 py-3 shadow-lg">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3">
          {/* Logo y Marca */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/20 shrink-0">
              <Beer className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.4]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base sm:text-lg tracking-tight text-white">
                  BARMASTER <span className="text-amber-400">POS</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Turno Activo
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 hidden sm:block">
                Bebidas, Cajas, Mesas, Barra y Cuadre de Caja
              </p>
            </div>
          </div>

          {/* Navegación Desktop / Tablet */}
          <nav className="hidden md:flex items-center gap-2 bg-[#0f1115] p-1.5 rounded-xl border border-slate-800/80">
            <button
              onClick={() => setActiveTab('pos')}
              className={`flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'pos'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Mesas y Barra</span>
              {Object.keys(activeOrders).length > 0 && (
                <span
                  className={`px-1.5 py-0.5 text-xs rounded-full font-bold ${
                    activeTab === 'pos'
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {Object.keys(activeOrders).length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('inventory')}
              className={`flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Inventario (Cajas/Und)</span>
              {lowStockCount > 0 && (
                <span className="px-1.5 py-0.5 text-xs rounded-full font-bold bg-red-500 text-white">
                  {lowStockCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('cash')}
              className={`flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'cash'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Cuadre de Caja</span>
            </button>
          </nav>

          {/* Copias de seguridad y reinicio de datos locales */}
          <div className="flex items-center gap-1.5">
            <input
              ref={backupInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleImportBackup}
            />
            <button
              onClick={() => backupInputRef.current?.click()}
              title="Importar copia de seguridad"
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Importar</span>
            </button>
            <button
              onClick={handleExportBackup}
              title="Descargar copia de seguridad"
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Respaldo</span>
            </button>
            <button
              onClick={() => setResetConfirmOpen(true)}
              title="Borrar los datos guardados en este navegador"
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-red-300 hover:text-red-200 bg-slate-800/50 hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Empezar en blanco</span>
            </button>
          </div>
        </div>
      </header>

      {/* NAVEGACIÓN INFERIOR FIJA PARA CELULARES (Touch-friendly) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#14171d]/95 backdrop-blur-md border-t border-slate-800 px-2 py-1.5 grid grid-cols-3 gap-1 shadow-2xl">
        <button
          onClick={() => setActiveTab('pos')}
          className={`flex flex-col items-center justify-center py-2 rounded-xl text-xs font-bold relative transition-all ${
            activeTab === 'pos'
              ? 'bg-amber-500 text-slate-950'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <LayoutGrid className="w-5 h-5 mb-0.5" />
          <span>Mesas / Barra</span>
          {Object.keys(activeOrders).length > 0 && (
            <span
              className={`absolute top-1.5 right-4 px-1.5 py-0.2 text-[10px] rounded-full font-extrabold ${
                activeTab === 'pos'
                  ? 'bg-slate-950 text-amber-400'
                  : 'bg-amber-500 text-slate-950'
              }`}
            >
              {Object.keys(activeOrders).length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex flex-col items-center justify-center py-2 rounded-xl text-xs font-bold relative transition-all ${
            activeTab === 'inventory'
              ? 'bg-amber-500 text-slate-950'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Package className="w-5 h-5 mb-0.5" />
          <span>Inventario</span>
          {lowStockCount > 0 && (
            <span className="absolute top-1.5 right-4 px-1.5 py-0.2 text-[10px] rounded-full font-extrabold bg-red-500 text-white">
              {lowStockCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('cash')}
          className={`flex flex-col items-center justify-center py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'cash'
              ? 'bg-amber-500 text-slate-950'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calculator className="w-5 h-5 mb-0.5" />
          <span>Cuadre Caja</span>
        </button>
      </nav>

      {/* CONTENIDO PRINCIPAL POR MÓDULO */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 sm:p-5">
        {activeTab === 'pos' && (
          <POSView
            spots={INITIAL_SPOTS}
            activeOrders={activeOrders}
            selectedSpotId={selectedSpotId}
            onSelectSpot={setSelectedSpotId}
            selectedSpot={selectedSpot}
            currentOrder={currentOrder}
            currentOrderTotal={currentOrderTotal}
            products={products}
            reservedStockMap={reservedStockMap}
            posCategory={posCategory}
            setPosCategory={setPosCategory}
            posSearch={posSearch}
            setPosSearch={setPosSearch}
            onAddProduct={addProductToOrder}
            onUpdateQty={updateOrderItemQty}
            onOpenNoteModal={(index, item) =>
              setNoteModalItem({ index, note: item.note || '', name: item.name })
            }
            onClearOrder={clearCurrentOrder}
            onOpenCheckout={() => setCheckoutModalOpen(true)}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryView
            products={products}
            setProducts={setProducts}
            reservedStockMap={reservedStockMap}
            onOpenAddModal={() => {
              setEditingProduct(null);
              setProductModalOpen(true);
            }}
            onOpenEditModal={(prod) => {
              setEditingProduct(prod);
              setProductModalOpen(true);
            }}
            onOpenDeleteModal={(prod) => setDeletingProduct(prod)}
            showToast={showToast}
          />
        )}

        {activeTab === 'cash' && (
          <CashRegisterView
            shiftData={shiftData}
            setShiftData={setShiftData}
            shiftHistory={shiftHistory}
            activeOrdersCount={Object.keys(activeOrders).length}
            onOpenReport={() => setCloseShiftReportOpen(true)}
            showToast={showToast}
          />
        )}
      </main>

      {/* ==========================================
          MODALES Y NOTIFICACIONES
      ========================================== */}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-5 right-4 left-4 sm:left-auto sm:right-5 z-50">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-red-950/95 border-red-500/50 text-red-100'
                : 'bg-slate-900/95 border-emerald-500/50 text-emerald-100'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Modal de Cobro de Cuenta */}
      {checkoutModalOpen && currentOrder && (
        <CheckoutModal
          spot={selectedSpot}
          order={currentOrder}
          subtotal={currentOrderTotal}
          onClose={() => setCheckoutModalOpen(false)}
          onConfirm={handleCompletePayment}
        />
      )}

      {/* Modal de Nota en Producto */}
      {noteModalItem && (
        <NoteModal
          item={noteModalItem}
          onClose={() => setNoteModalItem(null)}
          onSave={(newNote) => saveItemNote(noteModalItem.index, newNote)}
        />
      )}

      {/* Modal Agregar/Editar Producto en Inventario */}
      {productModalOpen && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => setProductModalOpen(false)}
          onSave={(savedProd) => {
            if (editingProduct) {
              setProducts((prev) =>
                prev.map((p) => (p.id === savedProd.id ? savedProd : p))
              );
              showToast(`Producto "${savedProd.name}" actualizado`);
            } else {
              setProducts((prev) => [
                { ...savedProd, id: 'p_' + Date.now() },
                ...prev,
              ]);
              showToast(`Producto "${savedProd.name}" agregado al inventario`);
            }
            setProductModalOpen(false);
          }}
        />
      )}

      {/* Modal Confirmar Eliminar Producto */}
      {deletingProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181b21] border border-red-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-red-400 mb-3">
              <Trash2 className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Eliminar Producto</h3>
            </div>
            <p className="text-sm text-slate-300 mb-6">
              ¿Estás seguro de que deseas eliminar <strong>"{deletingProduct.name}"</strong> del inventario? Esta acción no se puede deshacer.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeletingProduct(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDeleteProduct}
                className="px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white text-sm font-bold"
              >
                Sí, Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Reporte de Cierre de Turno */}
      {closeShiftReportOpen && (
        <ShiftReportModal
          shiftData={shiftData}
          activeOrdersCount={Object.keys(activeOrders).length}
          onClose={() => setCloseShiftReportOpen(false)}
          onStartNewShift={(newInitialCash) => {
            setShiftHistory((prev) => [
              { id: `T-${Date.now()}`, closedAt: new Date().toISOString(), shiftData },
              ...prev,
            ].slice(0, 250));
            setShiftData({
              openedAt: new Date().toISOString(),
              initialCash: newInitialCash,
              sales: [],
              expenses: [],
            });
            setCloseShiftReportOpen(false);
            showToast('Nuevo turno iniciado correctamente');
          }}
        />
      )}

      {/* Modal Confirmación Restaurar Catálogo de Fábrica */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181b21] border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-amber-400 mb-3">
              <RotateCcw className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Empezar en blanco</h3>
            </div>
            <p className="text-sm text-slate-300 mb-6">
              Esto borrará los productos, pedidos, ventas y gastos guardados en este navegador y dejará la caja en cero. Descarga primero una copia de seguridad si necesitas conservarlos. ¿Deseas continuar?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleResetDemoData}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold"
              >
                Sí, borrar y empezar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// MÓDULO 1: MAPA DE MESAS, BARRA Y COMANDA (POS)
// ==========================================

function POSView({
  spots,
  activeOrders,
  selectedSpotId,
  onSelectSpot,
  selectedSpot,
  currentOrder,
  currentOrderTotal,
  products,
  reservedStockMap,
  posCategory,
  setPosCategory,
  posSearch,
  setPosSearch,
  onAddProduct,
  onUpdateQty,
  onOpenNoteModal,
  onClearOrder,
  onOpenCheckout,
}) {
  const tables = spots.filter((s) => s.type === 'table');
  const barSpots = spots.filter((s) => s.type !== 'table');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = posCategory === 'Todas' || p.category === posCategory;
      const matchSearch = p.name.toLowerCase().includes(posSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, posCategory, posSearch]);

  const getSpotTotal = (spotId) => {
    const order = activeOrders[spotId];
    if (!order) return 0;
    return order.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  };

  const getSpotItemsCount = (spotId) => {
    const order = activeOrders[spotId];
    if (!order) return 0;
    return order.items.reduce((sum, i) => sum + i.qty, 0);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* COLUMNA IZQUIERDA: MAPA DE MESAS Y BARRA + CATÁLOGO RÁPIDO (7 cols) */}
      <div className="xl:col-span-7 space-y-5">
        {/* SECCIÓN 1: MAPA DE MESAS Y BARRA */}
        <div className="bg-[#181b21] border border-slate-800/90 rounded-2xl p-4 sm:p-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-amber-400" />
                <span>Plano de Mesas y Barra</span>
              </h2>
              <p className="text-xs text-slate-400">
                Toca una mesa o puesto de barra para cargar bebidas o cobrar
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" /> Libre
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Ocupada
              </span>
            </div>
          </div>

          {/* Zona de Barra / Venta Rápida */}
          <div className="mb-5">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400/90 mb-2.5 flex items-center gap-1.5">
              <Martini className="w-3.5 h-3.5" />
              <span>Barra & Venta Directa</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {barSpots.map((spot) => {
                const isOccupied = Boolean(activeOrders[spot.id]);
                const isSelected = selectedSpotId === spot.id;
                const total = getSpotTotal(spot.id);
                const isExpress = spot.type === 'bar_express';

                return (
                  <button
                    key={spot.id}
                    onClick={() => onSelectSpot(spot.id)}
                    className={`relative p-3 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[80px] ${
                      isSelected
                        ? 'ring-2 ring-amber-400 border-amber-400 bg-amber-500/10'
                        : isOccupied
                        ? 'bg-red-950/30 border-red-500/40 hover:border-red-400'
                        : isExpress
                        ? 'bg-slate-800/70 border-amber-500/30 hover:border-amber-400/70'
                        : 'bg-[#12151a] border-slate-800 hover:border-emerald-500/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1 w-full">
                      <span className="font-bold text-xs sm:text-sm text-white leading-tight">
                        {spot.name}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 mt-1 ${
                          isOccupied ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'
                        }`}
                      />
                    </div>
                    {isOccupied ? (
                      <div className="mt-2">
                        <div className="text-xs font-extrabold text-amber-400">
                          {formatCOP(total)}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {getSpotItemsCount(spot.id)} und.
                        </div>
                      </div>
                    ) : (
                      <div className="mt-2 text-[11px] font-medium text-emerald-400/90">
                        {isExpress ? 'Cobro rápido' : 'Disponible'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Zona de Mesas */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Salón Principal y Terraza
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {tables.map((table) => {
                const order = activeOrders[table.id];
                const isOccupied = Boolean(order);
                const isSelected = selectedSpotId === table.id;
                const total = getSpotTotal(table.id);

                return (
                  <button
                    key={table.id}
                    onClick={() => onSelectSpot(table.id)}
                    className={`relative p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[88px] ${
                      isSelected
                        ? 'ring-2 ring-amber-400 border-amber-400 bg-amber-500/15 shadow-lg shadow-amber-500/10'
                        : isOccupied
                        ? 'bg-red-950/30 border-red-500/40 hover:border-red-400'
                        : 'bg-[#12151a] border-slate-800 hover:border-emerald-500/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold text-sm text-white">{table.name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                          isOccupied
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                            : 'bg-emerald-500/15 text-emerald-400'
                        }`}
                      >
                        {isOccupied ? 'Ocupada' : 'Libre'}
                      </span>
                    </div>

                    {isOccupied ? (
                      <div className="mt-2">
                        <div className="text-sm font-extrabold text-amber-400">
                          {formatCOP(total)}
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-0.5">
                          <span>{getSpotItemsCount(table.id)} und.</span>
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-3 h-3" />
                            {formatTime(order.openedAt)}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-2.5 text-xs text-slate-500">
                        Cap. {table.capacity} pers.
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECCIÓN 2: CATÁLOGO DE BEBIDAS CON BOTONES RÁPIDOS (1 UND / BALDE x6 / CAJA) */}
        <div className="bg-[#181b21] border border-slate-800/90 rounded-2xl p-4 sm:p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Carta de Bebidas y Licores
              </h3>
              <p className="text-xs text-slate-400">
                Agrega por unidad suelta, balde (x6) o caja completa
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={posSearch}
                onChange={(e) => setPosSearch(e.target.value)}
                placeholder="Buscar Águila, Modelo, Mistic..."
                className="w-full bg-[#0f1115] border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Filtros de Categoría */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-thin">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = posCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setPosCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-[#12151a] text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Grid de Productos Táctiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredProducts.map((prod) => {
              const reserved = reservedStockMap[prod.id] || 0;
              const available = Math.max(0, prod.stock - reserved);
              const outOfStock = available <= 0;
              const { boxes, loose, isSingleUnitProduct } = getBoxesAndLoose(
                available,
                prod.unitsPerBox
              );
              const isBeerOrBoxed = prod.unitsPerBox >= 12;

              return (
                <div
                  key={prod.id}
                  className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all ${
                    outOfStock
                      ? 'bg-[#12151a]/50 border-slate-800/60 opacity-55'
                      : 'bg-[#12151a] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Info Superior */}
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 truncate">
                        {prod.category}
                      </span>
                      {!isSingleUnitProduct && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-medium shrink-0">
                          Caja x{prod.unitsPerBox}
                        </span>
                      )}
                    </div>

                    <div className="font-bold text-sm text-white leading-snug">
                      {prod.name}
                    </div>

                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="font-extrabold text-amber-400 text-base">
                        {formatCOP(prod.price)}{' '}
                        <span className="text-[11px] font-normal text-slate-400">/und</span>
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          outOfStock ? 'text-red-400' : 'text-emerald-400'
                        }`}
                      >
                        {outOfStock
                          ? 'Agotado'
                          : isSingleUnitProduct
                          ? `${available} disp.`
                          : `${boxes}C + ${loose}U (${available})`}
                      </span>
                    </div>
                  </div>

                  {/* Botones de Acción Rápida: +1 Und, Balde x6, Caja */}
                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => onAddProduct(prod, 1, false)}
                      className={`flex-1 py-2 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-all ${
                        outOfStock
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>1 Und</span>
                    </button>

                    {isBeerOrBoxed && (
                      <>
                        <button
                          type="button"
                          disabled={available < 6}
                          onClick={() => onAddProduct(prod, 6, false)}
                          title="Agregar Balde de 6 unidades"
                          className={`py-2 px-2 rounded-lg font-bold text-xs transition-all ${
                            available < 6
                              ? 'bg-slate-800/60 text-slate-600 cursor-not-allowed'
                              : 'bg-slate-800 hover:bg-slate-700 active:scale-95 text-amber-300 border border-slate-700'
                          }`}
                        >
                          Balde x6
                        </button>

                        <button
                          type="button"
                          disabled={available < prod.unitsPerBox}
                          onClick={() => onAddProduct(prod, prod.unitsPerBox, true)}
                          title={`Agregar Caja completa (${prod.unitsPerBox} und)`}
                          className={`py-2 px-2 rounded-lg font-bold text-xs transition-all ${
                            available < prod.unitsPerBox
                              ? 'bg-slate-800/60 text-slate-600 cursor-not-allowed'
                              : 'bg-sky-500/15 hover:bg-sky-500/25 active:scale-95 text-sky-300 border border-sky-500/30'
                          }`}
                        >
                          Caja
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredProducts.length === 0 && (
              <div className="col-span-full py-10 text-center text-slate-500 text-sm">
                No se encontraron bebidas con ese filtro.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* COLUMNA DERECHA: COMANDA ACTIVA Y COBRO (5 cols) */}
      <div className="xl:col-span-5 bg-[#181b21] border border-slate-800/90 rounded-2xl p-4 sm:p-5 shadow-2xl xl:sticky xl:top-20 flex flex-col min-h-[520px]">
        {/* Cabecera de Comanda */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase">
                {selectedSpot.type === 'table' ? 'Mesa' : 'Barra'}
              </span>
              <h2 className="text-xl font-extrabold text-white">{selectedSpot.name}</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {currentOrder
                ? `Abierta a las ${formatTime(currentOrder.openedAt)} • ${currentOrder.items.reduce(
                    (s, i) => s + i.qty,
                    0
                  )} unidades`
                : 'Libre — Agrega bebidas de la carta para abrir cuenta'}
            </p>
          </div>

          {currentOrder && currentOrder.items.length > 0 && (
            <button
              onClick={onClearOrder}
              title="Vaciar comanda"
              className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Lista de Ítems en la Comanda */}
        <div className="flex-1 overflow-y-auto py-3 space-y-2.5 max-h-[430px]">
          {!currentOrder || currentOrder.items.length === 0 ? (
            <div className="h-60 flex flex-col items-center justify-center text-center px-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-800/60 flex items-center justify-center text-slate-500 mb-3">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="text-slate-300 font-semibold text-sm">Comanda vacía</p>
              <p className="text-slate-500 text-xs mt-1 max-w-xs">
                Toca <strong>+ 1 Und</strong>, <strong>Balde x6</strong> o <strong>Caja</strong> en cualquier bebida para cargarla a{' '}
                <span className="text-slate-300 font-medium">{selectedSpot.name}</span>.
              </p>
            </div>
          ) : (
            currentOrder.items.map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                className="bg-[#12151a] border border-slate-800/90 rounded-xl p-3 flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-white leading-snug">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {formatCOP(item.price)} c/u
                    </div>
                  </div>
                  <div className="font-bold text-sm text-amber-400">
                    {formatCOP(item.price * item.qty)}
                  </div>
                </div>

                {/* Nota + Controles +/- */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                  <button
                    onClick={() => onOpenNoteModal(idx, item)}
                    className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg transition-colors ${
                      item.note
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'text-slate-400 hover:text-slate-200 bg-slate-800/50'
                    }`}
                  >
                    <Edit3 className="w-3 h-3" />
                    <span className="truncate max-w-[140px]">
                      {item.note ? item.note : 'Agregar nota'}
                    </span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQty(idx, -1)}
                      className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-white flex items-center justify-center font-bold transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-extrabold text-sm text-white">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => onUpdateQty(idx, 1)}
                      className="w-9 h-9 rounded-lg bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 flex items-center justify-center font-bold transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Resumen Financiero y Botón de Cobro */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal consumo</span>
              <span>{formatCOP(currentOrderTotal)}</span>
            </div>
            <div className="flex justify-between text-slate-400 text-xs">
              <span>Propina sugerida (10% opcional en cobro)</span>
              <span>{formatCOP(Math.round(currentOrderTotal * 0.1))}</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-slate-800/80">
              <span className="text-base font-bold text-white">Total Cuenta</span>
              <span className="text-2xl font-black text-emerald-400">
                {formatCOP(currentOrderTotal)}
              </span>
            </div>
          </div>

          <button
            disabled={!currentOrder || currentOrder.items.length === 0}
            onClick={onOpenCheckout}
            className={`w-full py-4 px-5 rounded-xl font-extrabold text-base flex items-center justify-center gap-2.5 transition-all shadow-lg ${
              !currentOrder || currentOrder.items.length === 0
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 shadow-emerald-500/20 active:scale-[0.99]'
            }`}
          >
            <Receipt className="w-5 h-5 stroke-[2.5]" />
            <span>Cobrar Cuenta • {formatCOP(currentOrderTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MÓDULO 2: INVENTARIO POR CAJAS Y UNIDADES
// ==========================================

function InventoryView({
  products,
  setProducts,
  reservedStockMap,
  onOpenAddModal,
  onOpenEditModal,
  onOpenDeleteModal,
  showToast,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Todas');
  const [onlyLowStock, setOnlyLowStock] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = categoryFilter === 'Todas' || p.category === categoryFilter;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const minUnits = (p.minBoxes || 1) * (p.unitsPerBox || 1);
      const matchLow = !onlyLowStock || p.stock <= minUnits;
      return matchCat && matchSearch && matchLow;
    });
  }, [products, categoryFilter, searchTerm, onlyLowStock]);

  const stats = useMemo(() => {
    let totalBoxes = 0;
    let totalLooseUnits = 0;
    let totalUnits = 0;
    let totalCostValue = 0;
    let totalRetailValue = 0;
    let lowStockItems = 0;

    products.forEach((p) => {
      const factor = Math.max(1, p.unitsPerBox || 1);
      const { boxes, loose, isSingleUnitProduct } = getBoxesAndLoose(p.stock, factor);
      if (!isSingleUnitProduct) {
        totalBoxes += boxes;
        totalLooseUnits += loose;
      }
      totalUnits += p.stock;

      const unitCost = factor > 1 ? (p.boxCost || 0) / factor : p.boxCost || 0;
      totalCostValue += p.stock * unitCost;
      totalRetailValue += p.stock * p.price;

      const minUnits = (p.minBoxes || 1) * factor;
      if (p.stock <= minUnits) lowStockItems++;
    });

    return {
      totalBoxes,
      totalLooseUnits,
      totalUnits,
      totalCostValue,
      totalRetailValue,
      lowStockItems,
    };
  }, [products]);

  const adjustStockUnits = (productId, deltaUnits, labelFeedback = null) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const nextStock = Math.max(0, p.stock + deltaUnits);
          return { ...p, stock: nextStock };
        }
        return p;
      })
    );
    if (labelFeedback) {
      showToast(labelFeedback);
    }
  };

  return (
    <div className="space-y-5">
      {/* Tarjetas de Resumen de Inventario */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
            <Box className="w-4 h-4 text-amber-400" />
            <span>Existencias en Bodega</span>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-white mt-1">
            {stats.totalBoxes} Cajas{' '}
            <span className="text-sm font-semibold text-amber-400">
              + {stats.totalLooseUnits} sueltas
            </span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Total general: <strong>{stats.totalUnits} unidades</strong> en {products.length} productos
          </div>
        </div>

        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-medium text-slate-400">Inversión Inventario (Costo)</div>
          <div className="text-xl sm:text-2xl font-extrabold text-amber-400 mt-1">
            {formatCOP(Math.round(stats.totalCostValue))}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">Valorizado según costo por caja</div>
        </div>

        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-medium text-slate-400">Potencial de Venta</div>
          <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-1">
            {formatCOP(stats.totalRetailValue)}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">Venta proyectada por unidad</div>
        </div>

        <div
          onClick={() => setOnlyLowStock(!onlyLowStock)}
          className={`cursor-pointer border rounded-2xl p-4 transition-all ${
            stats.lowStockItems > 0
              ? 'bg-red-950/25 border-red-500/40 hover:border-red-400'
              : 'bg-[#181b21] border-slate-800'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Alertas Stock Bajo</span>
            <AlertTriangle
              className={`w-4 h-4 ${
                stats.lowStockItems > 0 ? 'text-red-400' : 'text-slate-500'
              }`}
            />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-white mt-1 flex items-center gap-2">
            <span>{stats.lowStockItems}</span>
            <span className="text-xs font-normal text-slate-400">
              {onlyLowStock ? '(Mostrando alertas)' : '(Toca para filtrar)'}
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-0.5">Productos en nivel mínimo</div>
        </div>
      </div>

      {/* Controles y Lista/Tabla de Inventario */}
      <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg font-bold text-white">
              Inventario por Cajas y Unidades
            </h2>
            <p className="text-xs text-slate-400">
              Agrega entradas por caja completa (+1 Caja) o ajusta unidades sueltas (+1 / -1 Und)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar producto..."
                className="w-full bg-[#0f1115] border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md shadow-amber-500/20 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Agregar Producto</span>
            </button>
          </div>
        </div>

        {/* Filtros de categoría */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                categoryFilter === cat.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-[#12151a] text-slate-300 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
          {onlyLowStock && (
            <button
              onClick={() => setOnlyLowStock(false)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-500/20 text-red-300 border border-red-500/40 flex items-center gap-1"
            >
              <span>Solo Stock Bajo</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* VISTA MÓVIL / TABLET COMPACTA (TARJETAS) */}
        <div className="grid grid-cols-1 md:hidden gap-3">
          {filteredProducts.map((prod) => {
            const factor = Math.max(1, prod.unitsPerBox || 1);
            const { boxes, loose, isSingleUnitProduct } = getBoxesAndLoose(prod.stock, factor);
            const minUnits = (prod.minBoxes || 1) * factor;
            const isLow = prod.stock <= minUnits;
            const reserved = reservedStockMap[prod.id] || 0;
            const unitCost = factor > 1 ? Math.round((prod.boxCost || 0) / factor) : prod.boxCost || 0;

            return (
              <div
                key={prod.id}
                className={`p-4 rounded-xl border space-y-3 ${
                  isLow
                    ? 'bg-red-950/15 border-red-500/40'
                    : 'bg-[#12151a] border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-slate-400">{prod.category}</span>
                    <h4 className="font-bold text-base text-white">{prod.name}</h4>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Venta: <strong className="text-amber-400">{formatCOP(prod.price)}</strong>/und • Costo: {formatCOP(unitCost)}/und
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onOpenEditModal(prod)}
                      className="p-2 rounded-lg bg-slate-800 text-slate-300"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenDeleteModal(prod)}
                      className="p-2 rounded-lg bg-red-500/15 text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Desglose Cajas y Unidades */}
                <div className="bg-[#0f1115] rounded-xl p-3 flex items-center justify-between border border-slate-800/80">
                  <div>
                    <div className="text-xs text-slate-400">Stock Disponible</div>
                    {isSingleUnitProduct ? (
                      <div className="text-base font-extrabold text-white">
                        {prod.stock} Unidades
                      </div>
                    ) : (
                      <div className="text-base font-extrabold text-white">
                        <span className="text-amber-400">{boxes} Cajas</span> + {loose} Und
                        <span className="text-xs font-normal text-slate-400 ml-1.5">
                          ({prod.stock} und total)
                        </span>
                      </div>
                    )}
                    {reserved > 0 && (
                      <div className="text-[11px] text-amber-300 mt-0.5">
                        {reserved} und. en mesas abiertas
                      </div>
                    )}
                  </div>
                  {isLow && (
                    <span className="px-2 py-1 rounded-lg bg-red-500/20 text-red-300 text-xs font-bold">
                      Stock Bajo
                    </span>
                  )}
                </div>

                {/* Botones rápidos Cajas y Unidades */}
                <div className="grid grid-cols-2 gap-2">
                  {!isSingleUnitProduct && (
                    <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                      <button
                        onClick={() =>
                          adjustStockUnits(
                            prod.id,
                            -factor,
                            `-1 Caja (${factor} und) de ${prod.name}`
                          )
                        }
                        className="flex-1 py-2 rounded-lg bg-slate-800 text-red-300 font-bold text-xs"
                      >
                        -1 Caja
                      </button>
                      <button
                        onClick={() =>
                          adjustStockUnits(
                            prod.id,
                            factor,
                            `+1 Caja (${factor} und) de ${prod.name}`
                          )
                        }
                        className="flex-1 py-2 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-xs"
                      >
                        +1 Caja
                      </button>
                    </div>
                  )}

                  <div
                    className={`flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 ${
                      isSingleUnitProduct ? 'col-span-2' : ''
                    }`}
                  >
                    <button
                      onClick={() => adjustStockUnits(prod.id, -1)}
                      className="flex-1 py-2 rounded-lg bg-slate-800 text-slate-200 font-bold text-xs"
                    >
                      -1 Und
                    </button>
                    <button
                      onClick={() => adjustStockUnits(prod.id, 1)}
                      className="flex-1 py-2 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-xs"
                    >
                      +1 Und
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* VISTA DESKTOP / TABLET AMPLIA (TABLA COMPLETA) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
                <th className="py-3 px-3">Producto / Presentación</th>
                <th className="py-3 px-3">Categoría</th>
                <th className="py-3 px-3 text-right">Costo Caja / Und</th>
                <th className="py-3 px-3 text-right">Venta Und</th>
                <th className="py-3 px-3 text-center">Existencias (Cajas + Und)</th>
                <th className="py-3 px-3 text-center">Ajuste por Caja</th>
                <th className="py-3 px-3 text-center">Ajuste por Unidad</th>
                <th className="py-3 px-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm">
              {filteredProducts.map((prod) => {
                const factor = Math.max(1, prod.unitsPerBox || 1);
                const { boxes, loose, isSingleUnitProduct } = getBoxesAndLoose(prod.stock, factor);
                const minUnits = (prod.minBoxes || 1) * factor;
                const isLow = prod.stock <= minUnits;
                const reserved = reservedStockMap[prod.id] || 0;
                const unitCost =
                  factor > 1 ? Math.round((prod.boxCost || 0) / factor) : prod.boxCost || 0;

                return (
                  <tr
                    key={prod.id}
                    className={`hover:bg-slate-800/30 transition-colors ${
                      isLow ? 'bg-red-950/15' : ''
                    }`}
                  >
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{prod.name}</span>
                        {isLow && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                            <AlertTriangle className="w-3 h-3" /> Stock Bajo
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {isSingleUnitProduct
                          ? 'Manejo por unidad individual'
                          : `Caja de ${factor} unidades`}
                        {reserved > 0 && (
                          <span className="text-amber-400 ml-2">
                            • {reserved} und. en mesas
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-3 text-slate-400 text-xs">{prod.category}</td>

                    <td className="py-3.5 px-3 text-right">
                      <div className="text-slate-300 font-medium">
                        {formatCOP(prod.boxCost || 0)}
                      </div>
                      {!isSingleUnitProduct && (
                        <div className="text-[11px] text-slate-500">
                          {formatCOP(unitCost)} /und
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-3 text-right font-bold text-amber-400">
                      {formatCOP(prod.price)}
                    </td>

                    <td className="py-3.5 px-3 text-center">
                      {isSingleUnitProduct ? (
                        <span className="font-extrabold text-base text-white">
                          {prod.stock} und
                        </span>
                      ) : (
                        <div>
                          <span className="font-extrabold text-base text-amber-400">
                            {boxes} {boxes === 1 ? 'Caja' : 'Cajas'}
                          </span>
                          <span className="font-bold text-white"> + {loose} und</span>
                          <div className="text-[11px] text-slate-400">
                            Total: {prod.stock} unidades
                          </div>
                        </div>
                      )}
                    </td>

                    {/* Botones +/- Caja */}
                    <td className="py-3.5 px-3">
                      {isSingleUnitProduct ? (
                        <div className="text-center text-xs text-slate-600">—</div>
                      ) : (
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() =>
                              adjustStockUnits(
                                prod.id,
                                -factor,
                                `-1 Caja (${factor} und) de ${prod.name}`
                              )
                            }
                            title={`Restar 1 Caja (${factor} und)`}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-300 text-slate-300 text-xs font-bold transition-colors"
                          >
                            -1 Caja
                          </button>
                          <button
                            onClick={() =>
                              adjustStockUnits(
                                prod.id,
                                factor,
                                `+1 Caja (${factor} und) de ${prod.name}`
                              )
                            }
                            title={`Sumar 1 Caja (${factor} und)`}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 hover:text-slate-950 text-amber-300 border border-amber-500/30 text-xs font-bold transition-colors"
                          >
                            +1 Caja
                          </button>
                        </div>
                      )}
                    </td>

                    {/* Botones +/- Unidad */}
                    <td className="py-3.5 px-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => adjustStockUnits(prod.id, -1)}
                          title="Restar 1 unidad"
                          className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-300 flex items-center justify-center font-bold transition-colors"
                        >
                          -1
                        </button>
                        <button
                          onClick={() => adjustStockUnits(prod.id, 1)}
                          title="Sumar 1 unidad"
                          className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-500/20 hover:text-emerald-400 text-slate-300 flex items-center justify-center font-bold transition-colors"
                        >
                          +1
                        </button>
                      </div>
                    </td>

                    {/* Editar / Eliminar */}
                    <td className="py-3.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onOpenEditModal(prod)}
                          title="Editar producto, cajas y precios"
                          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onOpenDeleteModal(prod)}
                          title="Eliminar producto del inventario"
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/25 text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MÓDULO 3: CUADRE DE CAJA (CIERRE DE TURNO)
// ==========================================

function CashRegisterView({
  shiftData,
  setShiftData,
  shiftHistory,
  activeOrdersCount,
  onOpenReport,
  showToast,
}) {
  const [editingBase, setEditingBase] = useState(false);
  const [baseInput, setBaseInput] = useState(String(shiftData.initialCash));
  const [countedCashInput, setCountedCashInput] = useState('');

  // Formulario nuevo gasto
  const [expenseDesc, setExpenseDesc] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');

  // Cálculos financieros del turno
  const summary = useMemo(() => {
    let cashSales = 0;
    let transferSales = 0;
    let cardSales = 0;
    let totalTips = 0;

    shiftData.sales.forEach((sale) => {
      totalTips += sale.tip || 0;
      if (sale.paymentMethod === 'Efectivo') {
        cashSales += sale.total;
      } else if (sale.paymentMethod.includes('Transferencia')) {
        transferSales += sale.total;
      } else {
        cardSales += sale.total;
      }
    });

    const totalSales = cashSales + transferSales + cardSales;
    const totalExpenses = shiftData.expenses.reduce((sum, e) => sum + e.amount, 0);
    const expectedCash = shiftData.initialCash + cashSales - totalExpenses;

    return {
      cashSales,
      transferSales,
      cardSales,
      totalTips,
      totalSales,
      totalExpenses,
      expectedCash,
    };
  }, [shiftData]);

  const countedCash = countedCashInput === '' ? null : Number(countedCashInput);
  const cashDifference = countedCash !== null ? countedCash - summary.expectedCash : null;

  const handleSaveBase = (e) => {
    e.preventDefault();
    const val = Math.max(0, Number(baseInput) || 0);
    setShiftData((prev) => ({ ...prev, initialCash: val }));
    setEditingBase(false);
    showToast('Base inicial de caja actualizada');
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const amount = Number(expenseAmount);
    if (!expenseDesc.trim() || !amount || amount <= 0) {
      showToast('Ingresa una descripción y un monto válido para el gasto', 'error');
      return;
    }

    const newExpense = {
      id: 'G-' + Date.now().toString().slice(-4),
      description: expenseDesc.trim(),
      amount,
      timestamp: new Date().toISOString(),
    };

    setShiftData((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses],
    }));

    setExpenseDesc('');
    setExpenseAmount('');
    showToast(`Gasto registrado: ${formatCOP(amount)}`);
  };

  const handleDeleteExpense = (id) => {
    setShiftData((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
    showToast('Gasto eliminado');
  };

  return (
    <div className="space-y-5">
      {/* Alerta si hay mesas abiertas */}
      {activeOrdersCount > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          <p className="text-sm text-amber-200">
            Actualmente hay <strong>{activeOrdersCount} mesa(s)/puesto(s)</strong> con cuentas abiertas sin cobrar. Recuerda cobrarlas antes del cierre definitivo del turno.
          </p>
        </div>
      )}

      {/* TARJETAS DE INGRESOS POR MÉTODO DE PAGO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Base Inicial */}
        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Base Inicial de Caja</span>
            <button
              onClick={() => {
                setBaseInput(String(shiftData.initialCash));
                setEditingBase(!editingBase);
              }}
              className="text-xs text-amber-400 hover:underline flex items-center gap-1"
            >
              <Edit3 className="w-3 h-3" /> Editar
            </button>
          </div>

          {editingBase ? (
            <form onSubmit={handleSaveBase} className="mt-2 flex gap-2">
              <input
                type="number"
                value={baseInput}
                onChange={(e) => setBaseInput(e.target.value)}
                className="w-full bg-[#0f1115] border border-amber-500 rounded-lg px-2.5 py-1.5 text-sm font-bold text-white"
                autoFocus
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
              >
                OK
              </button>
            </form>
          ) : (
            <div className="text-2xl font-extrabold text-white mt-1.5">
              {formatCOP(shiftData.initialCash)}
            </div>
          )}
          <div className="text-[11px] text-slate-500 mt-1">
            Turno iniciado: {formatTime(shiftData.openedAt)}
          </div>
        </div>

        {/* Ventas Efectivo */}
        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Ventas en Efectivo</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1.5">
            {formatCOP(summary.cashSales)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Entra directo al cajón</div>
        </div>

        {/* Ventas Transferencia */}
        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Nequi / Daviplata / Transf.</span>
            <Smartphone className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-purple-400 mt-1.5">
            {formatCOP(summary.transferSales)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Abonos digitales</div>
        </div>

        {/* Ventas Datáfono */}
        <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Datáfono / Tarjetas</span>
            <CreditCard className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold text-sky-400 mt-1.5">
            {formatCOP(summary.cardSales)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Venta Total Turno: <strong className="text-white">{formatCOP(summary.totalSales)}</strong>
          </div>
        </div>
      </div>

      {/* GRID PRINCIPAL DE CUADRE Y GASTOS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* COLUMNA IZQUIERDA: ARQUEO DE EFECTIVO Y CIERRE (6 cols) */}
        <div className="lg:col-span-6 bg-[#181b21] border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
              <Calculator className="w-5 h-5 text-amber-400" />
              <span>Arqueo y Cuadre de Efectivo</span>
            </h2>
            <p className="text-xs text-slate-400 mb-5">
              Compara el dinero físico en caja contra el saldo calculado por el sistema
            </p>

            {/* Fórmula de Efectivo Esperado */}
            <div className="bg-[#12151a] border border-slate-800 rounded-xl p-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>(+) Base Inicial de Caja</span>
                <span className="font-semibold">{formatCOP(shiftData.initialCash)}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>(+) Ventas en Efectivo</span>
                <span className="font-semibold">{formatCOP(summary.cashSales)}</span>
              </div>
              <div className="flex justify-between text-red-400">
                <span>(-) Gastos / Salidas de Caja</span>
                <span className="font-semibold">-{formatCOP(summary.totalExpenses)}</span>
              </div>
              <div className="pt-2.5 border-t border-slate-800 flex justify-between items-center">
                <span className="font-bold text-white">Efectivo Esperado en Caja</span>
                <span className="text-xl font-black text-amber-400">
                  {formatCOP(summary.expectedCash)}
                </span>
              </div>
            </div>

            {/* Campo Efectivo Real Contado */}
            <div className="mt-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Efectivo Real Contado (Billetes y Monedas en Cajón)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  $
                </span>
                <input
                  type="number"
                  value={countedCashInput}
                  onChange={(e) => setCountedCashInput(e.target.value)}
                  placeholder="Ingresa el monto contado..."
                  className="w-full bg-[#0f1115] border-2 border-slate-700 focus:border-amber-500 rounded-xl pl-9 pr-4 py-3.5 text-lg font-extrabold text-white placeholder-slate-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Resultado de Diferencia */}
            {cashDifference !== null && (
              <div
                className={`mt-4 p-4 rounded-xl border flex items-center justify-between ${
                  cashDifference === 0
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : cashDifference > 0
                    ? 'bg-sky-500/10 border-sky-500/40 text-sky-300'
                    : 'bg-red-500/15 border-red-500/40 text-red-300'
                }`}
              >
                <div>
                  <div className="text-xs font-bold uppercase">
                    {cashDifference === 0
                      ? '¡Caja Cuadrada Perfectamente!'
                      : cashDifference > 0
                      ? 'Sobrante en Caja'
                      : 'Faltante en Caja'}
                  </div>
                  <div className="text-xs opacity-80 mt-0.5">
                    {cashDifference === 0
                      ? 'El efectivo físico coincide con el esperado'
                      : 'Diferencia entre contado y esperado'}
                  </div>
                </div>
                <div className="text-xl font-black">
                  {cashDifference > 0 ? `+${formatCOP(cashDifference)}` : formatCOP(cashDifference)}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onOpenReport}
            className="w-full py-4 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
          >
            <FileText className="w-5 h-5" />
            <span>Cerrar Turno / Generar Reporte</span>
          </button>
        </div>

        {/* COLUMNA DERECHA: GASTOS DE CAJA Y ÚLTIMAS VENTAS (6 cols) */}
        <div className="lg:col-span-6 space-y-5">
          {/* Gastos / Salidas de Caja */}
          <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h3 className="text-base font-bold text-white mb-1">
              Gastos / Salidas de Caja Menor
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Registra compras de hielo, limones, domicilios o pagos hechos con efectivo de caja
            </p>

            <form onSubmit={handleAddExpense} className="flex flex-col sm:flex-row gap-2.5 mb-4">
              <input
                type="text"
                value={expenseDesc}
                onChange={(e) => setExpenseDesc(e.target.value)}
                placeholder="Ej. Compra de hielo y limones"
                className="flex-1 bg-[#0f1115] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <input
                type="number"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                placeholder="Monto ($)"
                className="w-full sm:w-36 bg-[#0f1115] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 font-bold text-sm whitespace-nowrap transition-colors"
              >
                + Registrar Gasto
              </button>
            </form>

            <div className="space-y-2 max-h-44 overflow-y-auto">
              {shiftData.expenses.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">
                  No hay salidas de efectivo registradas en este turno.
                </p>
              ) : (
                shiftData.expenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between bg-[#12151a] border border-slate-800/80 rounded-xl px-3.5 py-2.5 text-sm"
                  >
                    <div>
                      <div className="text-slate-200 font-medium">{exp.description}</div>
                      <div className="text-[11px] text-slate-500">{formatTime(exp.timestamp)}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-red-400">-{formatCOP(exp.amount)}</span>
                      <button
                        onClick={() => handleDeleteExpense(exp.id)}
                        className="text-slate-500 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Historial de Ventas del Turno */}
          <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white">
                Ventas Registradas en el Turno ({shiftData.sales.length})
              </h3>
              <span className="text-xs font-semibold text-emerald-400">
                Propinas: {formatCOP(summary.totalTips)}
              </span>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto">
              {shiftData.sales.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Aún no se han cerrado cuentas en este turno.
                </p>
              ) : (
                shiftData.sales.map((sale) => (
                  <div
                    key={sale.id}
                    className="flex items-center justify-between bg-[#12151a] border border-slate-800/80 rounded-xl px-3.5 py-2.5 text-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{sale.spotName}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {sale.paymentMethod.split(' ')[0]}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {sale.id} • {formatTime(sale.timestamp)} • {sale.itemsCount} und.
                        {sale.tip > 0 ? ` (Incl. propina ${formatCOP(sale.tip)})` : ''}
                      </div>
                    </div>
                    <div className="font-extrabold text-emerald-400">
                      {formatCOP(sale.total)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-[#181b21] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white">Turnos cerrados</h3>
              <span className="text-xs text-slate-400">{shiftHistory.length} guardados en este equipo</span>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {shiftHistory.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">Al cerrar el primer turno, su resumen aparecerá aquí.</p>
              ) : (
                shiftHistory.map((record) => {
                  const archived = record.shiftData;
                  const gross = archived.sales.reduce((sum, sale) => sum + (Number(sale.total) || 0), 0);
                  const expenses = archived.expenses.reduce((sum, expense) => sum + (Number(expense.amount) || 0), 0);
                  const cashSales = archived.sales.filter((sale) => sale.paymentMethod === 'Efectivo').reduce((sum, sale) => sum + (Number(sale.total) || 0), 0);
                  const expectedCash = (Number(archived.initialCash) || 0) + cashSales - expenses;
                  return (
                    <div key={record.id} className="flex flex-wrap items-center justify-between gap-2 bg-[#12151a] border border-slate-800/80 rounded-xl px-3.5 py-3 text-sm">
                      <div>
                        <div className="font-bold text-white">{new Date(archived.openedAt).toLocaleDateString('es-CO')} · {archived.sales.length} ventas</div>
                        <div className="text-[11px] text-slate-500">Cerrado {formatTime(record.closedAt)} · Gastos {formatCOP(expenses)} · Efectivo esperado {formatCOP(expectedCash)}</div>
                      </div>
                      <div className="font-extrabold text-emerald-400">{formatCOP(gross)}</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENTES MODALES AUXILIARES
// ==========================================

function CheckoutModal({ spot, order, subtotal, onClose, onConfirm }) {
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [includeTip, setIncludeTip] = useState(true);
  const [cashReceived, setCashReceived] = useState('');

  const tipAmount = includeTip ? Math.round(subtotal * 0.1) : 0;
  const totalToPay = subtotal + tipAmount;
  const receivedNum = Number(cashReceived) || 0;
  const change = receivedNum - totalToPay;

  const quickBills = [
    totalToPay,
    Math.ceil(totalToPay / 10000) * 10000,
    Math.ceil(totalToPay / 50000) * 50000,
    100000,
    200000,
  ].filter((v, idx, arr) => v >= totalToPay && arr.indexOf(v) === idx);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#181b21] border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold uppercase text-amber-400">Cerrar y Cobrar</span>
            <h3 className="text-xl font-extrabold text-white">{spot.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#12151a] border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex justify-between text-sm text-slate-300">
            <span>Subtotal Consumo ({order.items.reduce((s, i) => s + i.qty, 0)} und.)</span>
            <span className="font-semibold">{formatCOP(subtotal)}</span>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
              <input
                type="checkbox"
                checked={includeTip}
                onChange={(e) => setIncludeTip(e.target.checked)}
                className="w-4 h-4 accent-amber-500 rounded"
              />
              <span>Incluir Servicio / Propina voluntaria (10%)</span>
            </label>
            <span className="text-sm font-semibold text-amber-400">
              {formatCOP(tipAmount)}
            </span>
          </div>

          <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
            <span className="font-bold text-white">TOTAL A PAGAR</span>
            <span className="text-2xl font-black text-emerald-400">
              {formatCOP(totalToPay)}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
            Método de Pago
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'Efectivo', label: 'Efectivo', icon: DollarSign },
              { id: 'Transferencia / Nequi / Daviplata', label: 'Nequi / Transf.', icon: Smartphone },
              { id: 'Datáfono / Tarjeta', label: 'Datáfono', icon: CreditCard },
            ].map((m) => {
              const Icon = m.icon;
              const selected = paymentMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-xs font-bold transition-all ${
                    selected
                      ? 'bg-amber-500/15 border-amber-400 text-amber-300'
                      : 'bg-[#12151a] border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {paymentMethod === 'Efectivo' && (
          <div className="bg-[#12151a] border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase text-slate-400">
                Efectivo Recibido
              </label>
              <div className="flex gap-1.5">
                {quickBills.slice(0, 3).map((bill) => (
                  <button
                    key={bill}
                    type="button"
                    onClick={() => setCashReceived(String(bill))}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-amber-400"
                  >
                    {formatCOP(bill)}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="number"
              value={cashReceived}
              onChange={(e) => setCashReceived(e.target.value)}
              placeholder={`Mínimo ${formatCOP(totalToPay)}`}
              className="w-full bg-[#0f1115] border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-3 text-lg font-extrabold text-white focus:outline-none"
            />

            {receivedNum > 0 && (
              <div className="flex justify-between items-center pt-1">
                <span className="text-xs font-semibold text-slate-400">
                  {change >= 0 ? 'Cambio / Devuelta:' : 'Falta por pagar:'}
                </span>
                <span
                  className={`text-lg font-black ${
                    change >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {formatCOP(Math.abs(change))}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={paymentMethod === 'Efectivo' && change < 0}
            onClick={() =>
              onConfirm({
                paymentMethod,
                tipAmount,
              })
            }
            className="flex-[2] py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20"
          >
            Confirmar Pago y Liberar
          </button>
        </div>
      </div>
    </div>
  );
}

function NoteModal({ item, onClose, onSave }) {
  const [text, setText] = useState(item.note || '');
  const quickNotes = ['Bien fría', 'Michelada', 'Con hielo', 'Con limón', 'Poco dulce', 'Balde x6'];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#181b21] border border-slate-700 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-base">Nota para: {item.name}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {quickNotes.map((qn) => (
            <button
              key={qn}
              type="button"
              onClick={() => setText((prev) => (prev ? `${prev}, ${qn}` : qn))}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-medium"
            >
              + {qn}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe indicaciones especiales..."
          className="w-full bg-[#0f1115] border border-slate-700 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
          autoFocus
        />

        <div className="flex justify-end gap-2.5">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold"
          >
            Cancelar
          </button>
          <button
            onClick={() => onSave(text)}
            className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold"
          >
            Guardar Nota
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODAL AGREGAR / EDITAR PRODUCTO POR CAJAS Y UNIDADES
// ==========================================

function ProductFormModal({ product, onClose, onSave }) {
  const initialFactor = product?.unitsPerBox || 30;
  const { boxes: initBoxes, loose: initLoose } = product
    ? getBoxesAndLoose(product.stock, initialFactor)
    : { boxes: 2, loose: 0 };

  const [name, setName] = useState(product?.name || '');
  const [category, setCategory] = useState(product?.category || 'Cervezas Nacionales');
  const [unitsPerBox, setUnitsPerBox] = useState(String(initialFactor));
  const [stockBoxes, setStockBoxes] = useState(String(initBoxes));
  const [stockLoose, setStockLoose] = useState(String(initLoose));
  const [boxCost, setBoxCost] = useState(product?.boxCost ? String(product.boxCost) : '');
  const [price, setPrice] = useState(product?.price ? String(product.price) : '');
  const [boxPrice, setBoxPrice] = useState(product?.boxPrice ? String(product.boxPrice) : '');
  const [minBoxes, setMinBoxes] = useState(
    product?.minBoxes !== undefined ? String(product.minBoxes) : '1'
  );

  const factorNum = Math.max(1, Number(unitsPerBox) || 1);
  const boxesNum = Math.max(0, Number(stockBoxes) || 0);
  const looseNum = Math.max(0, Number(stockLoose) || 0);
  const totalCalculatedUnits = factorNum === 1 ? looseNum : boxesNum * factorNum + looseNum;
  const calculatedUnitCost =
    factorNum > 0 && Number(boxCost) > 0 ? Math.round(Number(boxCost) / factorNum) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    onSave({
      id: product?.id,
      name: name.trim(),
      category,
      unitsPerBox: factorNum,
      stock: totalCalculatedUnits,
      boxCost: Math.max(0, Number(boxCost) || 0),
      price: Math.max(0, Number(price) || 0),
      boxPrice: Math.max(0, Number(boxPrice) || Number(price) * factorNum),
      minBoxes: Math.max(1, Number(minBoxes) || 1),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-[#181b21] border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase text-amber-400">
              Gestión de Inventario
            </span>
            <h3 className="text-lg font-bold text-white">
              {product ? 'Editar Bebida / Caja' : 'Agregar Nueva Bebida al Inventario'}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nombre y Categoría */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Nombre del Producto
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Cerveza Poker / Budweiser"
              className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Categoría</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            >
              {CATEGORIES.filter((c) => c.id !== 'Todas').map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Configuración de Unidades por Caja */}
        <div className="bg-[#12151a] border border-slate-800 rounded-xl p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              <span>Unidades por Caja / Paca</span>
            </label>
            <div className="flex gap-1.5">
              {[
                { label: 'x30 (Águila/Costeña)', val: '30' },
                { label: 'x38 (Costeñita)', val: '38' },
                { label: 'x24 (Import./Mistic)', val: '24' },
                { label: 'x12', val: '12' },
                { label: 'x1 (Coctel)', val: '1' },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => {
                    setUnitsPerBox(preset.val);
                    if (preset.val === '1') setStockBoxes('0');
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition-colors ${
                    unitsPerBox === preset.val
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Und. por Caja
              </label>
              <input
                type="number"
                min="1"
                required
                value={unitsPerBox}
                onChange={(e) => setUnitsPerBox(e.target.value)}
                className="w-full bg-[#0f1115] border border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Cajas Completas
              </label>
              <input
                type="number"
                min="0"
                disabled={factorNum === 1}
                value={factorNum === 1 ? 0 : stockBoxes}
                onChange={(e) => setStockBoxes(e.target.value)}
                className="w-full bg-[#0f1115] border border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-amber-400 disabled:opacity-40"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Unidades Sueltas
              </label>
              <input
                type="number"
                min="0"
                value={stockLoose}
                onChange={(e) => setStockLoose(e.target.value)}
                className="w-full bg-[#0f1115] border border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-white"
              />
            </div>
          </div>

          <div className="text-xs text-slate-300 bg-slate-900/80 px-3 py-2 rounded-lg flex justify-between">
            <span>Stock Total Calculado en Bodega:</span>
            <strong className="text-emerald-400">{totalCalculatedUnits} unidades</strong>
          </div>
        </div>

        {/* Costos y Precios */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              {factorNum === 1 ? 'Costo Unidad ($)' : 'Costo por Caja ($)'}
            </label>
            <input
              type="number"
              min="0"
              required
              value={boxCost}
              onChange={(e) => setBoxCost(e.target.value)}
              placeholder="78000"
              className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
            {factorNum > 1 && calculatedUnitCost > 0 && (
              <span className="text-[11px] text-slate-400 mt-0.5 block">
                Costo und: {formatCOP(calculatedUnitCost)}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Precio Venta Und ($)
            </label>
            <input
              type="number"
              min="0"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="5000"
              className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3 py-2.5 text-sm font-bold text-amber-400 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              {factorNum === 1 ? 'Alerta Mín. Und' : 'Alerta Mín. Cajas'}
            </label>
            <input
              type="number"
              min="1"
              required
              value={minBoxes}
              onChange={(e) => setMinBoxes(e.target.value)}
              className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        {factorNum > 1 && (
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Precio Venta Caja Completa en Mesa/Barra ($ COP - Opcional)
            </label>
            <input
              type="number"
              min="0"
              value={boxPrice}
              onChange={(e) => setBoxPrice(e.target.value)}
              placeholder={`Ej. ${Number(price || 0) * factorNum}`}
              className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        )}

        <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold"
          >
            Guardar en Inventario
          </button>
        </div>
      </form>
    </div>
  );
}

function ShiftReportModal({ shiftData, activeOrdersCount, onClose, onStartNewShift }) {
  const [nextBase, setNextBase] = useState(String(shiftData.initialCash));

  const totals = useMemo(() => {
    let cash = 0;
    let transfer = 0;
    let card = 0;
    let tips = 0;
    shiftData.sales.forEach((s) => {
      tips += s.tip || 0;
      if (s.paymentMethod === 'Efectivo') cash += s.total;
      else if (s.paymentMethod.includes('Transferencia')) transfer += s.total;
      else card += s.total;
    });
    const expenses = shiftData.expenses.reduce((sum, e) => sum + e.amount, 0);
    return {
      cash,
      transfer,
      card,
      tips,
      grossSales: cash + transfer + card,
      expenses,
      expectedCash: shiftData.initialCash + cash - expenses,
    };
  }, [shiftData]);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#181b21] border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold uppercase text-amber-400">Resumen Ejecutivo</span>
            <h3 className="text-xl font-extrabold text-white">Reporte de Cierre de Turno</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#0f1115] border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2 text-slate-300">
          <div className="text-center border-b border-dashed border-slate-700 pb-2 mb-2">
            <div className="font-bold text-sm text-white">BARMASTER POS - CIERRE Z</div>
            <div className="text-slate-400">
              Inicio: {new Date(shiftData.openedAt).toLocaleString('es-CO')}
            </div>
            <div className="text-slate-400">
              Cierre: {new Date().toLocaleString('es-CO')}
            </div>
          </div>

          <div className="flex justify-between">
            <span>Base Inicial:</span>
            <span>{formatCOP(shiftData.initialCash)}</span>
          </div>
          <div className="flex justify-between text-emerald-400">
            <span>(+) Ventas Efectivo:</span>
            <span>{formatCOP(totals.cash)}</span>
          </div>
          <div className="flex justify-between text-purple-400">
            <span>(+) Nequi / Transferencias:</span>
            <span>{formatCOP(totals.transfer)}</span>
          </div>
          <div className="flex justify-between text-sky-400">
            <span>(+) Datáfono / Tarjetas:</span>
            <span>{formatCOP(totals.card)}</span>
          </div>
          <div className="flex justify-between text-red-400">
            <span>(-) Gastos / Salidas Caja:</span>
            <span>-{formatCOP(totals.expenses)}</span>
          </div>

          <div className="border-t border-dashed border-slate-700 pt-2 mt-2 space-y-1">
            <div className="flex justify-between font-bold text-white text-sm">
              <span>TOTAL VENTAS TURNO:</span>
              <span>{formatCOP(totals.grossSales)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Propinas Recaudadas:</span>
              <span>{formatCOP(totals.tips)}</span>
            </div>
            <div className="flex justify-between font-bold text-amber-400 text-sm pt-1">
              <span>EFECTIVO EN CAJA:</span>
              <span>{formatCOP(totals.expectedCash)}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#12151a] border border-slate-800 rounded-xl p-4 space-y-3">
          {activeOrdersCount > 0 && (
            <p className="text-xs text-amber-300">Cobra o cancela las {activeOrdersCount} cuenta(s) abiertas antes de cerrar el turno.</p>
          )}
          <label className="block text-xs font-bold uppercase text-slate-300">
            Base Inicial para el Próximo Turno ($ COP)
          </label>
          <input
            type="number"
            value={nextBase}
            onChange={(e) => setNextBase(e.target.value)}
            className="w-full bg-[#0f1115] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white"
          />
          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir</span>
            </button>
            <button
              type="button"
              disabled={activeOrdersCount > 0}
              onClick={() => onStartNewShift(Math.max(0, Number(nextBase) || 0))}
              className="flex-[2] py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40 text-slate-950 font-extrabold text-xs"
            >
              Finalizar y Abrir Nuevo Turno
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
