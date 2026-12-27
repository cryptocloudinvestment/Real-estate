import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  LogOut,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings as SettingsIcon,
  Shield,
  ShoppingCart,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  SUPPORTED_COUNTRIES,
  WORLD_CURRENCIES,
  type AdminStats,
  type AdminUser,
  type ContactInquiry,
  type DeviceCondition,
  type FxProviderId,
  type HardwareProfile,
  type OrderRecord,
  type OrderStatus,
  type Product,
  type SiteSettings,
} from '../../shared/types';
import { formatCurrency, getVariantDisplayPrice } from '../utils/currency';

interface AdminPortalViewProps {
  onCatalogUpdated: () => void;
  onSettingsUpdated: (settings: SiteSettings) => void;
  onBackToStore: () => void;
}

type AdminTab = 'overview' | 'orders' | 'catalog' | 'settings';

const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'approved',
  'rejected',
  'processing',
  'shipped',
  'delivered',
];

const HARDWARE_PROFILE_OPTIONS: Array<{ value: HardwareProfile; label: string }> = [
  { value: '18-pro', label: 'iPhone 18 Pro / Pro Max (Plateau Triple)' },
  { value: 'duo-fold', label: 'iPhone Duo (Foldable)' },
  { value: '17-pro', label: 'iPhone 17 Pro / Pro Max' },
  { value: 'air-slim', label: 'iPhone Air (Ultra-Thin Single)' },
  { value: '17-pill', label: 'iPhone 17 (Vertical Pill)' },
  { value: '17e-single', label: 'iPhone 17e (Single Lens)' },
  { value: '16-pro', label: 'iPhone 16 Pro / Pro Max' },
  { value: '16-pill', label: 'iPhone 16 / 16 Plus' },
  { value: '16e-single', label: 'iPhone 16e' },
  { value: '15-pro', label: 'iPhone 15 Pro / Pro Max' },
  { value: '15-diag', label: 'iPhone 15 / 15 Plus' },
  { value: '14-pro', label: 'iPhone 14 Pro / Pro Max' },
  { value: '14-diag', label: 'iPhone 14 / 14 Plus' },
  { value: '13-pro', label: 'iPhone 13 Pro / Pro Max' },
  { value: '13-diag', label: 'iPhone 13 / 13 mini' },
  { value: '12-pro', label: 'iPhone 12 Pro / Pro Max' },
  { value: '12-dual', label: 'iPhone 12 / 12 mini' },
  { value: '11-pro', label: 'iPhone 11 Pro / Pro Max' },
  { value: '11-dual', label: 'iPhone 11' },
  { value: 'se-home', label: 'iPhone SE (Home Button)' },
  { value: 'xs-pill', label: 'iPhone XS / XS Max' },
  { value: 'xr-single', label: 'iPhone XR' },
];

const FX_PREVIEW_CODES = ['NGN', 'USD', 'IDR', 'GBP', 'EUR', 'GHS', 'ZAR', 'CAD', 'INR', 'KES'];

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  onCatalogUpdated,
  onSettingsUpdated,
  onBackToStore,
}) => {
  // Auth state stored strictly in React memory (never localStorage)
  const [authToken, setAuthToken] = useState<string>('');
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authStatusLoading, setAuthStatusLoading] = useState(true);
  const [claimed, setClaimed] = useState(true);
  const [adminEmailHint, setAdminEmailHint] = useState<string | null>(null);

  // Login / Claim form state
  const [emailInput, setEmailInput] = useState('');
  const [fullNameInput, setFullNameInput] = useState('Store Administrator');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [manualNgnRate, setManualNgnRate] = useState('1400');
  const [manualIdrRate, setManualIdrRate] = useState('18430');
  const [refreshingFx, setRefreshingFx] = useState(false);
  const [dashboardNotice, setDashboardNotice] = useState('');

  // Orders filter
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [statusNoteMap, setStatusNoteMap] = useState<Record<string, string>>({});

  // Catalog management
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdSeries, setNewProdSeries] = useState('iPhone 18 Series');
  const [newProdYear, setNewProdYear] = useState('2026');
  const [newProdChip, setNewProdChip] = useState('');
  const [newProdDisplay, setNewProdDisplay] = useState('');
  const [newProdCamera, setNewProdCamera] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdProfile, setNewProdProfile] = useState<HardwareProfile>('18-pro');
  const [newProdStorage, setNewProdStorage] = useState('256GB');
  const [newProdColor, setNewProdColor] = useState('Silver');
  const [newProdColorHex, setNewProdColorHex] = useState('#D8DADF');
  const [newProdCondition, setNewProdCondition] =
    useState<DeviceCondition>('Brand New (Sealed)');
  const [newProdBasePrice, setNewProdBasePrice] = useState('1750000');
  const [newProdStockQty, setNewProdStockQty] = useState('5');

  // New variant inline form
  const [newVarStorage, setNewVarStorage] = useState('512GB');
  const [newVarColor, setNewVarColor] = useState('Black');
  const [newVarColorHex, setNewVarColorHex] = useState('#1C1D20');
  const [newVarCondition, setNewVarCondition] =
    useState<DeviceCondition>('Brand New (Sealed)');
  const [newVarBasePrice, setNewVarBasePrice] = useState('1950000');
  const [newVarStockQty, setNewVarStockQty] = useState('5');

  const storeBaseCurrency = settingsForm?.baseCurrency || stats?.baseCurrency || 'NGN';

  useEffect(() => {
    fetch('/api/admin/auth/status')
      .then((r) => r.json())
      .then((data) => {
        setClaimed(Boolean(data.claimed));
        setAdminEmailHint(data.adminEmailConfigured || null);
        if (data.adminEmailConfigured) {
          setEmailInput(data.adminEmailConfigured);
        }
      })
      .catch(() => {})
      .finally(() => setAuthStatusLoading(false));
  }, []);

  const authFetch = async (url: string, options: RequestInit = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        Authorization: `Bearer ${authToken}`,
      },
    });
    if (res.status === 401) {
      setAuthToken('');
      setAdminUser(null);
    }
    return res;
  };

  const loadDashboardData = async (tokenOverride?: string) => {
    const tok = tokenOverride ?? authToken;
    if (!tok) return;
    const headers = { Authorization: `Bearer ${tok}` };
    const [dashRes, ordersRes, prodRes] = await Promise.all([
      fetch('/api/admin/dashboard', { headers }),
      fetch('/api/admin/orders', { headers }),
      fetch('/api/admin/products', { headers }),
    ]);

    if (dashRes.ok) {
      const d = await dashRes.json();
      setStats(d.stats);
      setSettingsForm(d.settings);
      setInquiries(d.inquiries || []);
      const usdRates = d.settings?.exchangeRates?.usdRates || {};
      if (usdRates.NGN) setManualNgnRate(String(usdRates.NGN));
      if (usdRates.IDR) setManualIdrRate(String(usdRates.IDR));
    }
    if (ordersRes.ok) {
      const o = await ordersRes.json();
      setOrders(o.orders || []);
    }
    if (prodRes.ok) {
      const p = await prodRes.json();
      setProducts(p.products || []);
    }
  };

  const flashNotice = (msg: string) => {
    setDashboardNotice(msg);
    window.setTimeout(() => setDashboardNotice(''), 3500);
  };

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.trim().length < 10) {
      setAuthError('Administrator password must contain at least 10 non-whitespace characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput,
          fullName: fullNameInput,
          password: passwordInput,
          confirmPassword: confirmPasswordInput,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Unable to claim administrator credentials.');
        return;
      }
      setAuthToken(data.token);
      setAdminUser(data.admin);
      setClaimed(true);
      setPasswordInput('');
      setConfirmPasswordInput('');
      await loadDashboardData(data.token);
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      setAuthToken(data.token);
      setAdminUser(data.admin);
      setPasswordInput('');
      await loadDashboardData(data.token);
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (authToken) {
      await authFetch('/api/admin/auth/logout', { method: 'POST' }).catch(() => {});
    }
    setAuthToken('');
    setAdminUser(null);
  };

  const handleOrderStatusChange = async (orderId: string, status: OrderStatus) => {
    const note = statusNoteMap[orderId] || '';
    const res = await authFetch(`/api/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, note }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
      flashNotice(`Order ${data.order.orderNumber} updated to ${status}.`);
      await loadDashboardData();
      onCatalogUpdated();
    }
  };

  const handleUpdateVariant = async (
    variantId: string,
    payload: {
      basePrice?: number;
      priceNgnOverride?: number | null;
      priceIdrOverride?: number | null;
      stockQty?: number;
      isAvailable?: boolean;
    },
  ) => {
    const res = await authFetch(`/api/admin/variants/${variantId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
      onCatalogUpdated();
      flashNotice('Variant updated.');
    }
  };

  const handleAddVariant = async (productId: string) => {
    const res = await authFetch(`/api/admin/products/${productId}/variants`, {
      method: 'POST',
      body: JSON.stringify({
        storage: newVarStorage,
        color: newVarColor,
        colorHex: newVarColorHex,
        condition: newVarCondition,
        basePrice: Number(newVarBasePrice),
        stockQty: Number(newVarStockQty),
        isAvailable: Number(newVarStockQty) > 0,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === productId ? data.product : p)));
      onCatalogUpdated();
      flashNotice('New variant added.');
    }
  };

  const handleDeleteVariant = async (variantId: string) => {
    const res = await authFetch(`/api/admin/variants/${variantId}`, { method: 'DELETE' });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
      onCatalogUpdated();
      flashNotice('Variant removed.');
    }
  };

  const handleUploadProductImage = async (productId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      const uploadRes = await authFetch('/api/admin/upload-image', {
        method: 'POST',
        body: JSON.stringify({ dataUrl }),
      });
      if (!uploadRes.ok) {
        const errData = await uploadRes.json().catch(() => ({}));
        flashNotice(errData.error || 'Image upload failed.');
        return;
      }
      const { imageUrl } = await uploadRes.json();
      const prodRes = await authFetch(`/api/admin/products/${productId}`, {
        method: 'PUT',
        body: JSON.stringify({ imageUrl }),
      });
      if (prodRes.ok) {
        const data = await prodRes.json();
        setProducts((prev) => prev.map((p) => (p.id === productId ? data.product : p)));
        onCatalogUpdated();
        flashNotice('Primary product image uploaded.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadGalleryImage = async (productId: string, file: File, label = 'Custom Angle') => {
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      const uploadRes = await authFetch('/api/admin/upload-image', {
        method: 'POST',
        body: JSON.stringify({ dataUrl }),
      });
      if (!uploadRes.ok) {
        const errData = await uploadRes.json().catch(() => ({}));
        flashNotice(errData.error || 'Image upload failed.');
        return;
      }
      const { imageUrl } = await uploadRes.json();
      const galRes = await authFetch(`/api/admin/products/${productId}/images`, {
        method: 'POST',
        body: JSON.stringify({ url: imageUrl, label, viewType: 'press' }),
      });
      if (galRes.ok) {
        const data = await galRes.json();
        setProducts((prev) => prev.map((p) => (p.id === productId ? data.product : p)));
        onCatalogUpdated();
        flashNotice('Gallery photo added.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteGalleryImage = async (imageId: string) => {
    const res = await authFetch(`/api/admin/images/${imageId}`, { method: 'DELETE' });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
      onCatalogUpdated();
      flashNotice('Gallery photo removed.');
    }
  };

  const handleProductToggle = async (
    product: Product,
    patch: { isFeatured?: boolean; isActive?: boolean; imageUrl?: string | null },
  ) => {
    const res = await authFetch(`/api/admin/products/${product.id}`, {
      method: 'PUT',
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === product.id ? data.product : p)));
      onCatalogUpdated();
      flashNotice('Product updated.');
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/admin/products', {
      method: 'POST',
      body: JSON.stringify({
        name: newProdName,
        series: newProdSeries,
        releaseYear: Number(newProdYear),
        chip: newProdChip,
        displaySize: newProdDisplay,
        cameraSummary: newProdCamera,
        description: newProdDesc,
        hardwareProfile: newProdProfile,
        isFeatured: true,
        isActive: true,
        initialStorage: newProdStorage,
        initialColor: newProdColor,
        initialColorHex: newProdColorHex,
        initialCondition: newProdCondition,
        initialBasePrice: Number(newProdBasePrice),
        initialStockQty: Number(newProdStockQty),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      flashNotice(data.error || 'Could not add iPhone model.');
      return;
    }
    setProducts((prev) => [data.product, ...prev]);
    setShowAddProduct(false);
    setNewProdName('');
    onCatalogUpdated();
    flashNotice(`${data.product.name} added to catalogue.`);
  };

  const handleDeleteProduct = async (productId: string) => {
    const res = await authFetch(`/api/admin/products/${productId}`, { method: 'DELETE' });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      onCatalogUpdated();
      flashNotice('Product removed from catalogue.');
    }
  };

  const handleRefreshFxNow = async () => {
    setRefreshingFx(true);
    try {
      const res = await authFetch('/api/admin/fx/refresh', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setSettingsForm(data.settings);
        onSettingsUpdated(data.settings);
        flashNotice(`Live exchange rates refreshed via ${data.settings.exchangeRates.provider}.`);
      } else {
        flashNotice('Could not refresh live rates right now.');
      }
    } finally {
      setRefreshingFx(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    const res = await authFetch('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify({
        baseCurrency: settingsForm.baseCurrency,
        fxProvider: settingsForm.fxProvider,
        fxUpdateFrequencyMinutes: Number(settingsForm.fxUpdateFrequencyMinutes),
        supportedCurrencies: settingsForm.supportedCurrencies,
        supportEmail: settingsForm.supportEmail,
        supportPhone: settingsForm.supportPhone,
        whatsappNumber: settingsForm.whatsappNumber,
        businessAddress: settingsForm.businessAddress,
        shippingNotice: settingsForm.shippingNotice,
        paymentNotice: settingsForm.paymentNotice,
        shippingConfigured: settingsForm.shippingConfigured,
        enabledCountries: settingsForm.enabledCountries,
        allowAutoFx: settingsForm.fxProvider !== 'manual',
        manualNgnRate: Number(manualNgnRate),
        manualIdrRate: Number(manualIdrRate),
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setSettingsForm(data.settings);
      onSettingsUpdated(data.settings);
      if (Array.isArray(data.products)) {
        setProducts(data.products);
      }
      onCatalogUpdated();
      await loadDashboardData();
      flashNotice('Website, currency & FX settings saved.');
    }
  };

  const handleMarkInquiryReviewed = async (id: string) => {
    const res = await authFetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'reviewed' }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'reviewed' } : i)));
      await loadDashboardData();
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
    const q = orderSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q) ||
      o.customerPhone.toLowerCase().includes(q) ||
      o.country.toLowerCase().includes(q)
    );
  });

  // ================= ADMIN AUTH GATE (ONLY LOGIN SYSTEM ON SITE) =================
  if (!adminUser || !authToken) {
    return (
      <section className="bg-zinc-50 py-14 min-h-[75vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500">
              <Shield className="w-4 h-4 text-zinc-900" />
              <span>Admin Access Only</span>
            </div>
            <button
              type="button"
              onClick={onBackToStore}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-950 cursor-pointer"
            >
              Back to Store
            </button>
          </div>

          {authStatusLoading ? (
            <p className="text-sm text-zinc-500 py-8 text-center">Checking server auth status...</p>
          ) : !claimed ? (
            <form onSubmit={handleClaim} className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-zinc-950">Claim Administrator Access</h1>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  First-run setup: create your single server-protected administrator login for YOUR iPHONE CHOICE. Regular customers never log in.
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  {authError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullNameInput}
                  onChange={(e) => setFullNameInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@yourdomain.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Password (min. 10 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 cursor-pointer"
              >
                {authSubmitting ? 'Securing Admin Account...' : 'Create Admin Account & Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-zinc-950">Administrator Sign In</h1>
                <p className="text-xs text-zinc-600">
                  Authorized staff only. {adminEmailHint ? `Configured account: ${adminEmailHint}` : ''}
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  {authError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 cursor-pointer"
              >
                {authSubmitting ? 'Signing In...' : 'Sign In to Admin Dashboard'}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  // ================= AUTHENTICATED ADMIN DASHBOARD =================
  return (
    <section className="bg-zinc-50 min-h-[82vh] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Top Admin Header */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
              YOUR iPHONE CHOICE · Admin Console · Base Currency: {storeBaseCurrency}
            </p>
            <h1 className="text-xl font-bold text-zinc-950">
              {adminUser.fullName} ({adminUser.email})
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToStore}
              className="px-3.5 py-2 text-xs font-semibold border border-zinc-200 rounded-lg hover:bg-zinc-100 cursor-pointer"
            >
              View Storefront
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-zinc-950 text-white rounded-lg hover:bg-zinc-800 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {dashboardNotice && (
          <div className="p-3.5 rounded-xl bg-zinc-950 text-white text-xs font-medium flex items-center justify-between">
            <span>{dashboardNotice}</span>
            <button type="button" onClick={() => setDashboardNotice('')} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto">
          {(
            [
              { id: 'orders', label: 'Orders & Approvals', icon: ShoppingCart },
              { id: 'catalog', label: 'iPhone Catalogue & Pricing', icon: Package },
              { id: 'overview', label: 'Statistics & Inquiries', icon: Shield },
              { id: 'settings', label: 'Contact, FX & Shipping', icon: SettingsIcon },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'bg-zinc-950 text-white'
                    : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB: OVERVIEW & INQUIRIES */}
        {activeTab === 'overview' && stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Orders', value: String(stats.totalOrders) },
                { label: 'Pending Approval', value: String(stats.pendingOrders) },
                { label: 'Approved Orders', value: String(stats.approvedOrders) },
                { label: 'Shipped / Delivered', value: String(stats.shippedOrDelivered) },
                {
                  label: `Order Volume (${stats.baseCurrency})`,
                  value: formatCurrency(stats.totalRevenueBase, stats.baseCurrency),
                },
                { label: 'Active iPhones', value: String(stats.activeProducts) },
                { label: 'Out-of-Stock Variants', value: String(stats.outOfStockVariants) },
                { label: 'New Inquiries', value: String(stats.unreadInquiries) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border border-zinc-200 rounded-xl p-4 space-y-1"
                >
                  <p className="text-xs text-zinc-500">{stat.label}</p>
                  <p className="text-2xl font-bold font-mono tabular-nums text-zinc-950">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-zinc-950">Customer Contact Inquiries</h2>
              {inquiries.length === 0 ? (
                <p className="text-sm text-zinc-500">No contact enquiries submitted yet.</p>
              ) : (
                <div className="divide-y divide-zinc-200">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="py-4 flex flex-col sm:flex-row justify-between gap-4">
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="font-semibold text-zinc-900">{inq.name}</span>
                          <span>·</span>
                          <span>{inq.email}</span>
                          {inq.orderNumber && (
                            <>
                              <span>·</span>
                              <span className="font-mono text-zinc-900">{inq.orderNumber}</span>
                            </>
                          )}
                        </div>
                        <p className="font-semibold text-zinc-950">{inq.subject}</p>
                        <p className="text-zinc-600 text-xs">{inq.message}</p>
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        {inq.status === 'new' ? (
                          <button
                            type="button"
                            onClick={() => handleMarkInquiryReviewed(inq.id)}
                            className="px-3 py-1.5 text-xs font-semibold bg-zinc-950 text-white rounded-lg cursor-pointer"
                          >
                            Mark Reviewed
                          </button>
                        ) : (
                          <span className="text-xs font-medium text-emerald-700">Reviewed</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-base font-bold text-zinc-950">
                Customer Orders ({filteredOrders.length}) · Base Currency {storeBaseCurrency}
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Order #, name, email..."
                    className="pl-8 pr-3 py-2 text-xs border border-zinc-200 rounded-lg focus:outline-none focus:border-zinc-950"
                  />
                </div>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs border border-zinc-200 rounded-lg bg-white"
                >
                  <option value="all">All Statuses</option>
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <p className="text-sm text-zinc-500 py-8 text-center">
                No orders found matching this filter.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => {
                  const isOpen = expandedOrderId === order.id;
                  return (
                    <div
                      key={order.id}
                      className="border border-zinc-200 rounded-xl overflow-hidden bg-white"
                    >
                      <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-50/70">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-zinc-950">
                              {order.orderNumber}
                            </span>
                            <span className="text-zinc-400">·</span>
                            <span className="font-semibold text-zinc-900">
                              {order.customerName}
                            </span>
                            <span className="text-zinc-400">·</span>
                            <span className="text-zinc-600">{order.country}</span>
                            <span className="text-zinc-400">·</span>
                            <span className="font-mono text-zinc-500">
                              {new Date(order.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600">
                            {order.items.map((i) => `${i.productName} (${i.storage}) ×${i.quantity}`).join(', ')}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <div className="text-right">
                            <span className="font-mono font-bold tabular-nums text-sm text-zinc-950 block">
                              {formatCurrency(order.baseTotal, order.baseCurrency)} ({order.baseCurrency})
                            </span>
                            {order.currency !== order.baseCurrency && (
                              <span className="text-[11px] font-mono text-zinc-500">
                                Customer view: {formatCurrency(order.totalDisplayAmount, order.currency)} ({order.currency})
                              </span>
                            )}
                          </div>

                          <select
                            aria-label={`Status for ${order.orderNumber}`}
                            value={order.status}
                            onChange={(e) =>
                              handleOrderStatusChange(order.id, e.target.value as OrderStatus)
                            }
                            className="px-2.5 py-1.5 text-xs font-semibold border border-zinc-300 rounded-lg bg-white uppercase"
                          >
                            {ORDER_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>

                          {order.status === 'pending' && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOrderStatusChange(order.id, 'approved')}
                                className="px-3 py-1.5 bg-emerald-700 text-white text-xs font-semibold rounded-lg hover:bg-emerald-800 cursor-pointer"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOrderStatusChange(order.id, 'rejected')}
                                className="px-3 py-1.5 bg-red-700 text-white text-xs font-semibold rounded-lg hover:bg-red-800 cursor-pointer"
                              >
                                Reject
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => setExpandedOrderId(isOpen ? null : order.id)}
                            className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="p-4 border-t border-zinc-200 space-y-4 text-xs">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <p className="font-semibold text-zinc-500 uppercase mb-1">
                                Customer Contact
                              </p>
                              <p className="text-zinc-950 font-medium">{order.customerName}</p>
                              <p className="text-zinc-700">{order.customerEmail}</p>
                              <p className="text-zinc-700">{order.customerPhone}</p>
                            </div>
                            <div>
                              <p className="font-semibold text-zinc-500 uppercase mb-1">
                                Delivery Details
                              </p>
                              <p className="text-zinc-950">{order.deliveryAddress}</p>
                              <p className="text-zinc-700">
                                {order.stateRegion}, {order.country}
                              </p>
                              <p className="text-zinc-500 mt-1">{order.deliveryMethod}</p>
                            </div>
                            <div>
                              <p className="font-semibold text-zinc-500 uppercase mb-1">
                                Currency &amp; Admin Note
                              </p>
                              <p className="text-zinc-700 mb-2">
                                Base: <strong>{formatCurrency(order.baseTotal, order.baseCurrency)}</strong> · Display:{' '}
                                <strong>{formatCurrency(order.totalDisplayAmount, order.currency)}</strong> (rate {order.exchangeRateUsed.toFixed(6)})
                              </p>
                              <input
                                type="text"
                                value={statusNoteMap[order.id] || ''}
                                onChange={(e) =>
                                  setStatusNoteMap((prev) => ({
                                    ...prev,
                                    [order.id]: e.target.value,
                                  }))
                                }
                                placeholder="Optional note saved on status change"
                                className="w-full px-2.5 py-1.5 border border-zinc-300 rounded-lg text-xs"
                              />
                              {order.orderNotes && (
                                <p className="mt-2 text-zinc-600">
                                  <strong>Customer Note:</strong> {order.orderNotes}
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <p className="font-semibold text-zinc-500 uppercase mb-1.5">
                              Ordered Items Breakdown
                            </p>
                            <div className="border border-zinc-200 rounded-lg divide-y divide-zinc-100">
                              {order.items.map((item) => (
                                <div key={item.id} className="px-3 py-2 flex items-center justify-between gap-2">
                                  <span>
                                    <strong>{item.productName}</strong> ({item.storage}, {item.color}, {item.condition}) ×{item.quantity}
                                  </span>
                                  <span className="font-mono text-zinc-900">
                                    {formatCurrency(item.baseLineTotal, item.baseCurrency)} {item.baseCurrency}
                                    {item.displayCurrency !== item.baseCurrency && (
                                      <span className="text-zinc-500">
                                        {' '}
                                        / {formatCurrency(item.displayLineTotal, item.displayCurrency)} {item.displayCurrency}
                                      </span>
                                    )}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="font-semibold text-zinc-500 uppercase mb-1.5">
                              Status History
                            </p>
                            <div className="space-y-1">
                              {order.history.map((h) => (
                                <div
                                  key={h.id}
                                  className="flex flex-wrap justify-between gap-2 py-1 border-b border-zinc-100 last:border-none"
                                >
                                  <span>
                                    <strong className="uppercase">{h.newStatus}</strong> — {h.note} (
                                    {h.changedBy})
                                  </span>
                                  <span className="font-mono text-zinc-500">
                                    {new Date(h.createdAt).toLocaleString()}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB: CATALOGUE & PRICING */}
        {activeTab === 'catalog' && (
          <div className="space-y-5">
            <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-zinc-950">
                  Manage Apple iPhones ({products.length})
                </h2>
                <p className="text-xs text-zinc-500">
                  Admin prices are entered in your store base currency ({storeBaseCurrency}). Storefront automatically converts into each customer&apos;s local currency.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddProduct((s) => !s)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-zinc-950 text-white text-xs font-semibold rounded-lg hover:bg-zinc-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New iPhone Model</span>
              </button>
            </div>

            {showAddProduct && (
              <form
                onSubmit={handleCreateProduct}
                className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-sm font-bold text-zinc-950">Add New Apple iPhone Model</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <input
                    required
                    placeholder="Model Name (e.g. iPhone 18)"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    required
                    placeholder="Series (e.g. iPhone 18 Series)"
                    value={newProdSeries}
                    onChange={(e) => setNewProdSeries(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    required
                    type="number"
                    placeholder="Release Year"
                    value={newProdYear}
                    onChange={(e) => setNewProdYear(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    required
                    placeholder="Chip (e.g. A20)"
                    value={newProdChip}
                    onChange={(e) => setNewProdChip(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    required
                    placeholder="Display Size"
                    value={newProdDisplay}
                    onChange={(e) => setNewProdDisplay(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    placeholder="Camera Summary"
                    value={newProdCamera}
                    onChange={(e) => setNewProdCamera(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <select
                    value={newProdProfile}
                    onChange={(e) => setNewProdProfile(e.target.value as HardwareProfile)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg bg-white"
                  >
                    {HARDWARE_PROFILE_OPTIONS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Initial Storage (e.g. 256GB)"
                    value={newProdStorage}
                    onChange={(e) => setNewProdStorage(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    placeholder="Initial Color"
                    value={newProdColor}
                    onChange={(e) => setNewProdColor(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    placeholder="Color Hex (#D8DADF)"
                    value={newProdColorHex}
                    onChange={(e) => setNewProdColorHex(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <select
                    value={newProdCondition}
                    onChange={(e) => setNewProdCondition(e.target.value as DeviceCondition)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg bg-white"
                  >
                    <option value="Brand New (Sealed)">Brand New (Sealed)</option>
                    <option value="Certified Refurbished">Certified Refurbished</option>
                    <option value="Pre-Owned (Mint)">Pre-Owned (Mint)</option>
                  </select>
                  <input
                    type="number"
                    required
                    placeholder={`Base Price (${storeBaseCurrency})`}
                    value={newProdBasePrice}
                    onChange={(e) => setNewProdBasePrice(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg font-mono"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Stock Qty"
                    value={newProdStockQty}
                    onChange={(e) => setNewProdStockQty(e.target.value)}
                    className="px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                  <input
                    placeholder="Short Description"
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    className="sm:col-span-2 lg:col-span-3 px-3 py-2 border border-zinc-300 rounded-lg"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-zinc-950 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Save Model
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="px-4 py-2 border border-zinc-200 text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {products.map((product) => {
                const isExpanded = expandedProductId === product.id;
                return (
                  <div
                    key={product.id}
                    className="bg-white border border-zinc-200 rounded-xl overflow-hidden"
                  >
                    <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-lg border border-zinc-200 bg-white p-1 shrink-0 flex items-center justify-center overflow-hidden">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Package className="w-4 h-4 text-zinc-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-zinc-950 truncate">
                            {product.name}{' '}
                            <span className="text-xs font-normal text-zinc-500">
                              · {product.series} ({product.releaseYear}) · {product.variants.length}{' '}
                              variants · {product.images?.length || 0} photos
                            </span>
                          </p>
                          <p className="text-xs text-zinc-500 truncate">
                            {product.chip} · {product.displaySize}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-50">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleUploadProductImage(product.id, file);
                            }}
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() =>
                            handleProductToggle(product, { isActive: !product.isActive })
                          }
                          className={`px-2.5 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                            product.isActive
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-zinc-200 bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          {product.isActive ? 'Visible' : 'Hidden'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setExpandedProductId(isExpanded ? null : product.id)}
                          className="px-3 py-1.5 bg-zinc-950 text-white font-semibold rounded-lg cursor-pointer"
                        >
                          {isExpanded ? 'Close Variants' : 'Edit Prices & Stock'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="p-1.5 text-zinc-400 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-4 border-t border-zinc-200 bg-zinc-50 space-y-4">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-200 text-zinc-500">
                                <th className="py-2 pr-3">Storage</th>
                                <th className="py-2 pr-3">Colour</th>
                                <th className="py-2 pr-3">Condition</th>
                                <th className="py-2 pr-3">Base Price ({storeBaseCurrency})</th>
                                <th className="py-2 pr-3">Est. USD / IDR</th>
                                <th className="py-2 pr-3">Stock</th>
                                <th className="py-2 pr-3">Status</th>
                                <th className="py-2">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200">
                              {product.variants.map((v) => (
                                <tr key={v.id}>
                                  <td className="py-2 pr-3 font-mono font-semibold">{v.storage}</td>
                                  <td className="py-2 pr-3">{v.color}</td>
                                  <td className="py-2 pr-3">{v.condition}</td>
                                  <td className="py-2 pr-3">
                                    <input
                                      key={`${v.id}-${v.baseCurrency}-${v.basePrice}`}
                                      type="number"
                                      defaultValue={v.basePrice}
                                      onBlur={(e) => {
                                        const val = Number(e.target.value);
                                        if (Number.isFinite(val) && val >= 0 && val !== v.basePrice) {
                                          handleUpdateVariant(v.id, { basePrice: val });
                                        }
                                      }}
                                      className="w-32 px-2 py-1 border border-zinc-300 rounded bg-white font-mono"
                                    />
                                  </td>
                                  <td className="py-2 pr-3 font-mono text-zinc-500">
                                    {settingsForm
                                      ? `${formatCurrency(
                                          getVariantDisplayPrice(v, 'USD', settingsForm.exchangeRates),
                                          'USD',
                                        )} · ${formatCurrency(
                                          getVariantDisplayPrice(v, 'IDR', settingsForm.exchangeRates),
                                          'IDR',
                                        )}`
                                      : `$${v.priceUsd}`}
                                  </td>
                                  <td className="py-2 pr-3">
                                    <input
                                      key={`${v.id}-qty-${v.stockQty}`}
                                      type="number"
                                      defaultValue={v.stockQty}
                                      onBlur={(e) => {
                                        const val = Math.max(0, Math.floor(Number(e.target.value)));
                                        if (val !== v.stockQty) {
                                          handleUpdateVariant(v.id, {
                                            stockQty: val,
                                            isAvailable: val > 0,
                                          });
                                        }
                                      }}
                                      className="w-16 px-2 py-1 border border-zinc-300 rounded bg-white font-mono"
                                    />
                                  </td>
                                  <td className="py-2 pr-3">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleUpdateVariant(v.id, {
                                          isAvailable: !v.isAvailable,
                                        })
                                      }
                                      className={`px-2 py-1 rounded font-semibold cursor-pointer ${
                                        v.isAvailable && v.stockQty > 0
                                          ? 'bg-emerald-100 text-emerald-800'
                                          : 'bg-red-100 text-red-800'
                                      }`}
                                    >
                                      {v.isAvailable && v.stockQty > 0 ? 'In Stock' : 'Out of Stock'}
                                    </button>
                                  </td>
                                  <td className="py-2">
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteVariant(v.id)}
                                      className="text-red-600 hover:underline cursor-pointer"
                                    >
                                      Remove
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* Add Variant Inline */}
                        <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-zinc-700 mr-1">Add Variant:</span>
                          <input
                            value={newVarStorage}
                            onChange={(e) => setNewVarStorage(e.target.value)}
                            placeholder="Storage"
                            className="w-20 px-2 py-1.5 border border-zinc-300 rounded"
                          />
                          <input
                            value={newVarColor}
                            onChange={(e) => setNewVarColor(e.target.value)}
                            placeholder="Color"
                            className="w-28 px-2 py-1.5 border border-zinc-300 rounded"
                          />
                          <input
                            value={newVarColorHex}
                            onChange={(e) => setNewVarColorHex(e.target.value)}
                            placeholder="#Hex"
                            className="w-20 px-2 py-1.5 border border-zinc-300 rounded font-mono"
                          />
                          <select
                            value={newVarCondition}
                            onChange={(e) => setNewVarCondition(e.target.value as DeviceCondition)}
                            className="px-2 py-1.5 border border-zinc-300 rounded bg-white"
                          >
                            <option value="Brand New (Sealed)">Brand New (Sealed)</option>
                            <option value="Certified Refurbished">Certified Refurbished</option>
                            <option value="Pre-Owned (Mint)">Pre-Owned (Mint)</option>
                          </select>
                          <input
                            type="number"
                            value={newVarBasePrice}
                            onChange={(e) => setNewVarBasePrice(e.target.value)}
                            placeholder={`Price (${storeBaseCurrency})`}
                            className="w-28 px-2 py-1.5 border border-zinc-300 rounded font-mono"
                          />
                          <input
                            type="number"
                            value={newVarStockQty}
                            onChange={(e) => setNewVarStockQty(e.target.value)}
                            placeholder="Qty"
                            className="w-16 px-2 py-1.5 border border-zinc-300 rounded font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddVariant(product.id)}
                            className="px-3 py-1.5 bg-zinc-950 text-white font-semibold rounded cursor-pointer"
                          >
                            + Add
                          </button>
                        </div>

                        {/* Product Photo Gallery Overview */}
                        <div className="p-3 bg-white border border-zinc-200 rounded-xl space-y-2.5 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-zinc-700">
                              Verified Gallery Images ({product.images?.length || 0})
                            </span>
                            <label className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-50 font-medium">
                              <Upload className="w-3 h-3" />
                              <span>Add Gallery Image</span>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleUploadGalleryImage(product.id, file);
                                }}
                              />
                            </label>
                          </div>
                          {product.images && product.images.length > 0 && (
                            <div className="flex items-center gap-2 overflow-x-auto pb-1">
                              {product.images.map((img) => (
                                <div
                                  key={img.id}
                                  className="relative w-16 shrink-0 border border-zinc-200 rounded-lg overflow-hidden bg-white"
                                >
                                  <div className="w-16 h-14 p-1 flex items-center justify-center">
                                    <img
                                      src={img.url}
                                      alt={img.label}
                                      className="w-full h-full object-contain"
                                    />
                                  </div>
                                  <p className="px-1 py-0.5 text-[9px] text-zinc-500 truncate border-t border-zinc-100 bg-zinc-50">
                                    {img.color || img.viewType}
                                  </p>
                                  <button
                                    type="button"
                                    title={`Remove ${img.label}`}
                                    onClick={() => handleDeleteGalleryImage(img.id)}
                                    className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-zinc-950/75 text-white flex items-center justify-center hover:bg-red-700 cursor-pointer"
                                  >
                                    <X className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: WEBSITE SETTINGS */}
        {activeTab === 'settings' && settingsForm && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-6"
          >
            <h2 className="text-base font-bold text-zinc-950">
              Website Contact, Shipping &amp; Worldwide Currency Configuration
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Customer Support Email
                </label>
                <input
                  type="email"
                  value={settingsForm.supportEmail}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, supportEmail: e.target.value })
                  }
                  placeholder="support@youriphonechoice.com"
                  className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Support Phone Number
                </label>
                <input
                  type="text"
                  value={settingsForm.supportPhone}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, supportPhone: e.target.value })
                  }
                  placeholder="+234 ... / +1 ..."
                  className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  WhatsApp Contact Number
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                  }
                  placeholder="+2348000000000"
                  className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Business Address (Optional)
                </label>
                <input
                  type="text"
                  value={settingsForm.businessAddress}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, businessAddress: e.target.value })
                  }
                  placeholder="Storefront or office location"
                  className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Payment Gateway Status Notice
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.paymentNotice}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, paymentNotice: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  International Shipping Notice
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.shippingNotice}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, shippingNotice: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-3">
                <input
                  id="ship-conf"
                  type="checkbox"
                  checked={settingsForm.shippingConfigured}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, shippingConfigured: e.target.checked })
                  }
                />
                <label htmlFor="ship-conf" className="text-xs font-semibold text-zinc-800">
                  Regional shipping logistics are configured and active
                </label>
              </div>

              {/* Worldwide Currency & Live Exchange Rate Engine */}
              <div className="sm:col-span-2 border-t border-zinc-200 pt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-zinc-950">
                      Base Currency &amp; Live Exchange-Rate Provider
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Changing Base Currency converts all existing catalogue variant base prices automatically.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={refreshingFx}
                    onClick={handleRefreshFxNow}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-300 bg-zinc-50 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshingFx ? 'animate-spin' : ''}`} />
                    <span>{refreshingFx ? 'Refreshing...' : 'Refresh Live Rates Now'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Store Base Currency
                    </label>
                    <select
                      value={settingsForm.baseCurrency}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, baseCurrency: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg bg-white"
                    >
                      {Object.values(WORLD_CURRENCIES).map((meta) => (
                        <option key={meta.code} value={meta.code}>
                          {meta.defaultFlag} {meta.code} — {meta.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Exchange-Rate Provider
                    </label>
                    <select
                      value={settingsForm.fxProvider}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          fxProvider: e.target.value as FxProviderId,
                        })
                      }
                      className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg bg-white"
                    >
                      <option value="open-er-api">Open Exchange Rates (open.er-api.com)</option>
                      <option value="fawaz-currency-api">Fawaz Currency API (jsDelivr CDN)</option>
                      <option value="manual">Manual / Offline Fallback Rates</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Cache Refresh Frequency
                    </label>
                    <select
                      value={settingsForm.fxUpdateFrequencyMinutes}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          fxUpdateFrequencyMinutes: Number(e.target.value),
                        })
                      }
                      className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg bg-white"
                    >
                      <option value={15}>Every 15 minutes</option>
                      <option value={60}>Every 1 hour</option>
                      <option value={360}>Every 6 hours (Recommended)</option>
                      <option value={720}>Every 12 hours</option>
                      <option value={1440}>Every 24 hours</option>
                    </select>
                  </div>
                </div>

                {/* Live Snapshot Preview */}
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600">
                    <span>
                      Active Snapshot: <strong className="text-zinc-950">{settingsForm.exchangeRates.provider}</strong>
                    </span>
                    <span className="font-mono">
                      Updated {new Date(settingsForm.exchangeRates.updatedAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                    {FX_PREVIEW_CODES.map((code) => {
                      const rate = settingsForm.exchangeRates.ratesFromBase[code];
                      return (
                        <div key={code} className="px-2.5 py-1.5 rounded bg-white border border-zinc-200 font-mono">
                          <span className="text-zinc-500">1 {settingsForm.exchangeRates.base} = </span>
                          <span className="font-semibold text-zinc-950">
                            {rate != null ? rate.toFixed(rate < 1 ? 6 : 2) : '—'} {code}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Manual / Fallback NGN per 1 USD
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={manualNgnRate}
                      onChange={(e) => setManualNgnRate(e.target.value)}
                      className="w-full px-3.5 py-2 border border-zinc-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Manual / Fallback IDR per 1 USD
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={manualIdrRate}
                      onChange={(e) => setManualIdrRate(e.target.value)}
                      className="w-full px-3.5 py-2 border border-zinc-300 rounded-lg font-mono"
                    />
                  </div>
                </div>

                {/* Supported Currencies Multi-Select */}
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-semibold text-zinc-700">
                    Supported Storefront Currencies ({settingsForm.supportedCurrencies.length} enabled)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.values(WORLD_CURRENCIES).map((meta) => {
                      const active = settingsForm.supportedCurrencies.includes(meta.code);
                      return (
                        <button
                          key={meta.code}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? settingsForm.supportedCurrencies.filter((x) => x !== meta.code)
                              : [...settingsForm.supportedCurrencies, meta.code];
                            if (next.length > 0) {
                              setSettingsForm({ ...settingsForm, supportedCurrencies: next });
                            }
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                            active
                              ? 'bg-zinc-950 text-white border-zinc-950'
                              : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
                          }`}
                        >
                          {meta.defaultFlag} {meta.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2 border-t border-zinc-200 pt-4">
                <p className="text-xs font-semibold text-zinc-700 mb-2">
                  Selectable Checkout Countries
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUPPORTED_COUNTRIES.map((c) => {
                    const active = settingsForm.enabledCountries.includes(c);
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          const next = active
                            ? settingsForm.enabledCountries.filter((x) => x !== c)
                            : [...settingsForm.enabledCountries, c];
                          setSettingsForm({ ...settingsForm, enabledCountries: next });
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                          active
                            ? 'bg-zinc-950 text-white border-zinc-950'
                            : 'bg-white text-zinc-700 border-zinc-300'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save Website Settings</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
