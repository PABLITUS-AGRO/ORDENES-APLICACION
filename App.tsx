
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard.tsx';
import WorkOrderForm from './components/WorkOrderForm.tsx';
import DataManagementView from './components/DataManagementView.tsx';
import type { WorkOrder, ProductPrice, ProductPackaging, Contratista, Lote, Status, Modification } from './types.ts';
import { 
  streamWorkOrders, 
  streamCollection, 
  addWorkOrder as addWorkOrderToDB,
  updateWorkOrder as updateWorkOrderInDB,
  updateWorkOrderStatus as updateWorkOrderStatusInDB,
  addWorkOrderModification as addWorkOrderModificationToDB,
} from './services/firestoreService.ts';
import DatabaseIcon from './components/icons/DatabaseIcon.tsx';
import AgroSprayIcon from './components/icons/AgroSprayIcon.tsx';

type View = 'dashboard' | 'form' | 'data';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [editingOrder, setEditingOrder] = useState<WorkOrder | null>(null);
  const [formKey, setFormKey] = useState(Date.now());
  
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [productPrices, setProductPrices] = useState<ProductPrice[]>([]);
  const [productPackagings, setProductPackagings] = useState<ProductPackaging[]>([]);
  const [contratistas, setContratistas] = useState<Contratista[]>([]);
  const [lotes, setLotes] = useState<Lote[]>([]);
  
  useEffect(() => {
    const unsubscribeWorkOrders = streamWorkOrders(setWorkOrders);
    const unsubscribePrices = streamCollection<ProductPrice>('productPrices', setProductPrices);
    const unsubscribePackagings = streamCollection<ProductPackaging>('productPackagings', setProductPackagings);
    const unsubscribeContratistas = streamCollection<Contratista>('contratistas', setContratistas);
    const unsubscribeLotes = streamCollection<Lote>('lotes', setLotes);

    return () => {
      unsubscribeWorkOrders();
      unsubscribePrices();
      unsubscribePackagings();
      unsubscribeContratistas();
      unsubscribeLotes();
    };
  }, []);

  const getNextOrderNumber = () => {
    if (workOrders.length === 0) return 2024001;
    const maxOrderNum = Math.max(...workOrders.map(wo => wo.numeroOrden), 0);
    return maxOrderNum + 1;
  };

  const handleSave = async (orderData: any) => {
    try {
      if (editingOrder) {
        const costoTotalOrden = orderData.productos.reduce((total: number, prod: any) => total + prod.costoTotal, 0);
        await updateWorkOrderInDB(editingOrder.id, {...orderData, costoTotalOrden});
      } else {
        const newOrder: Omit<WorkOrder, 'id'> = {
          ...orderData,
          numeroOrden: getNextOrderNumber(),
          fechaEmision: new Date().toISOString().split('T')[0],
          status: 'Emitida',
          modificaciones: [],
          costoTotalOrden: orderData.productos.reduce((total: number, prod: any) => total + prod.costoTotal, 0),
        };
        await addWorkOrderToDB(newOrder);
      }
      setEditingOrder(null);
      setCurrentView('dashboard');
    } catch (error) {
      console.error("Error al guardar la orden:", error);
      alert("Error al guardar la orden. Verifique los permisos de la base de datos (Reglas de Firestore) y su conexión a internet.");
    }
  };

  const handleSaveAndNew = async (orderData: any) => {
    try {
      const newOrder: Omit<WorkOrder, 'id'> = {
        ...orderData,
        numeroOrden: getNextOrderNumber(),
        fechaEmision: new Date().toISOString().split('T')[0],
        status: 'Emitida',
        modificaciones: [],
        costoTotalOrden: orderData.productos.reduce((total: number, prod: any) => total + prod.costoTotal, 0),
      };
      await addWorkOrderToDB(newOrder);
      setEditingOrder(null);
      setFormKey(Date.now()); 
      setCurrentView('form');
    } catch (error) {
      console.error("Error al guardar y crear nueva orden:", error);
      alert("Error al guardar la orden. Verifique los permisos de la base de datos (Reglas de Firestore) y su conexión a internet.");
    }
  };

  const handleAddModification = async (orderId: string, reason: string) => {
    try {
      const newModification: Modification = {
        id: `mod-${Date.now()}`,
        timestamp: new Date().toISOString(),
        reason: reason,
        changedBy: 'Despachador' // Placeholder
      };
      await addWorkOrderModificationToDB(orderId, newModification);
    } catch (error) {
      console.error("Error al añadir modificación:", error);
      alert("Error al añadir la modificación. Verifique los permisos de la base de datos y su conexión a internet.");
    }
  };

  const handleEdit = (order: WorkOrder) => {
    setEditingOrder(order);
    setFormKey(Date.now());
    setCurrentView('form');
  };

  const handleCancel = () => {
    setEditingOrder(null);
    setCurrentView('dashboard');
  };

  const handleNewOrderClick = () => {
    setEditingOrder(null);
    setFormKey(Date.now());
    setCurrentView('form');
  };

  const renderView = () => {
    switch(currentView) {
      case 'form':
        return <WorkOrderForm
                  key={formKey}
                  initialData={editingOrder}
                  productPrices={productPrices}
                  productPackagings={productPackagings}
                  contratistas={contratistas}
                  lotes={lotes}
                  onSave={handleSave}
                  onSaveAndNew={handleSaveAndNew}
                  onCancel={handleCancel}
                />;
      case 'data':
        return <DataManagementView />;
      case 'dashboard':
      default:
        return <Dashboard
                  workOrders={workOrders}
                  productPackagings={productPackagings}
                  lotes={lotes}
                  onStatusChange={updateWorkOrderStatusInDB}
                  onNewOrderClick={handleNewOrderClick}
                  onEditOrder={handleEdit}
                  onAddModification={handleAddModification}
                />;
    }
  }

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
              <AgroSprayIcon className="w-10 h-10 text-green-600" />
              <h1 className="text-xl font-bold text-slate-800">Gestor de Órdenes de Trabajo</h1>
            </div>
            <div className="flex items-center space-x-2">
              <button onClick={() => setCurrentView('data')} className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors" aria-label="Datos Maestros">
                <DatabaseIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
      <footer className="text-center py-4 text-sm text-slate-500"><p>&copy; {new Date().getFullYear()} Agro-Gestión. Todos los derechos reservados.</p></footer>
    </>
  );
};

export default App;
