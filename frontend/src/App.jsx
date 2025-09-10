import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import QRCode from 'qrcode.react';

const socket = io('http://localhost:4000');

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ batchId: '', name: '', origin: '' });

  useEffect(() => {
    fetch('http://localhost:4000/api/products')
      .then(r => r.json())
      .then(setProducts)
      .catch(console.error);

    socket.on('product_added', (p) => {
      setProducts(prev => [p, ...prev]);
    });
    socket.on('product_updated', (p) => {
      setProducts(prev => prev.map(x => x.id === p.id ? p : x));
    });

    return () => {
      socket.off('product_added');
      socket.off('product_updated');
    };
  }, []);

  async function addProduct(e) {
    e.preventDefault();
    const res = await fetch('http://localhost:4000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setForm({ batchId: '', name: '', origin: '' });
  }

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-semibold">Food Traceability — Demo</h1>
        <p className="text-slate-300">Real-time updates + blockchain-ready backend</p>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-1 card">
          <h2 className="text-xl font-medium mb-4">Register Batch</h2>
          <form onSubmit={addProduct} className="space-y-3">
            <input className="w-full p-3 rounded bg-white/5" placeholder="Batch ID" value={form.batchId} onChange={e => setForm({...form, batchId: e.target.value})} />
            <input className="w-full p-3 rounded bg-white/5" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input className="w-full p-3 rounded bg-white/5" placeholder="Origin" value={form.origin} onChange={e => setForm({...form, origin: e.target.value})} />
            <button className="px-4 py-2 bg-indigo-600 rounded">Register</button>
          </form>
        </section>

        <section className="md:col-span-2 card">
          <h2 className="text-xl font-medium mb-4">Live Feed</h2>
          <div className="grid gap-4">
            {products.length === 0 && <div className="text-slate-400">No products yet</div>}
            {products.map(p => (
              <div key={p.id} className="p-4 rounded-lg bg-white/3 flex justify-between items-center">
                <div>
                  <div className="font-semibold">{p.name} <span className="text-sm text-slate-300">({p.batchId})</span></div>
                  <div className="text-slate-400 text-sm">Origin: {p.origin} • Status: {p.status}</div>
                  <div className="text-xs text-slate-500">Timestamp: {new Date(p.timestamp).toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="mb-2"><QRCode value={JSON.stringify({batchId: p.batchId, id: p.id})} size={86} /></div>
                  <button className="px-3 py-1 text-sm rounded bg-amber-600">View</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
