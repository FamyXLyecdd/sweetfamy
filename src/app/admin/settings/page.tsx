'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Settings, Save, Upload, Palette, Globe, CreditCard, Bell } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

interface SiteSettings {
  siteName: string;
  siteDescription: string;
  siteLogo: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  currency: string;
  minDeposit: number;
  maxDeposit: number;
  paymentMethods: string[];
  supportEmail: string;
  discordLink: string;
  telegramLink: string;
  announcementText: string;
  announcementEnabled: boolean;
  maintenanceMode: boolean;
}

const defaultSettings: SiteSettings = {
  siteName: 'FAMY.TECH',
  siteDescription: 'Premium Digital Marketplace',
  siteLogo: '',
  primaryColor: '#00f0ff',
  secondaryColor: '#ffe600',
  accentColor: '#00f0ff',
  currency: 'USD',
  minDeposit: 1,
  maxDeposit: 1000,
  paymentMethods: ['crypto', 'paypal'],
  supportEmail: 'support@famy.tech',
  discordLink: '',
  telegramLink: '',
  announcementText: '',
  announcementEnabled: false,
  maintenanceMode: false,
};

export default function AdminSettingsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'general' | 'appearance' | 'payment' | 'notifications'>('general');

  useEffect(() => {
    if (session?.user?.role !== 'admin') {
      router.push('/');
      return;
    }
    fetchSettings();
  }, [session]);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings({ ...defaultSettings, ...data });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (!res.ok) {
        throw new Error('Failed to save settings');
      }

      setSuccess('Settings saved successfully!');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ] as const;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="zzz-loading" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-cyber text-3xl text-white">
            SITE <span className="text-zzz-accent">SETTINGS</span>
          </h1>
          <p className="text-gray-400 mt-1">Configure your shop settings</p>
        </div>
        <Button variant="primary" onClick={handleSave} loading={saving}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      {success && (
        <div className="p-4 bg-green-500/20 border border-green-500/30 text-green-400 rounded">
          {success}
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-500/20 border border-red-500/30 text-red-400 rounded">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-zzz-gray-700">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-3 font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'text-zzz-accent border-zzz-accent'
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <Card className="p-6">
          <h3 className="font-cyber text-xl text-white mb-6">General Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Site Name"
              value={settings.siteName}
              onChange={(e) => updateSetting('siteName', e.target.value)}
            />
            <Input
              label="Support Email"
              type="email"
              value={settings.supportEmail}
              onChange={(e) => updateSetting('supportEmail', e.target.value)}
            />
            <div className="md:col-span-2">
              <Input
                label="Site Description"
                value={settings.siteDescription}
                onChange={(e) => updateSetting('siteDescription', e.target.value)}
              />
            </div>
            <Input
              label="Discord Link"
              value={settings.discordLink}
              onChange={(e) => updateSetting('discordLink', e.target.value)}
              placeholder="https://discord.gg/..."
            />
            <Input
              label="Telegram Link"
              value={settings.telegramLink}
              onChange={(e) => updateSetting('telegramLink', e.target.value)}
              placeholder="https://t.me/..."
            />
            <div className="md:col-span-2">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => updateSetting('maintenanceMode', e.target.checked)}
                  className="w-5 h-5 rounded bg-zzz-gray-800 border-zzz-gray-600 text-zzz-accent focus:ring-zzz-accent"
                />
                <span className="text-white">Maintenance Mode</span>
              </label>
              <p className="text-sm text-gray-400 mt-1 ml-8">
                When enabled, only admins can access the site
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <Card className="p-6">
          <h3 className="font-cyber text-xl text-white mb-6">Appearance Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Primary Color</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => updateSetting('primaryColor', e.target.value)}
                  className="w-12 h-12 rounded cursor-pointer bg-transparent"
                />
                <Input
                  value={settings.primaryColor}
                  onChange={(e) => updateSetting('primaryColor', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Secondary Color</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={settings.secondaryColor}
                  onChange={(e) => updateSetting('secondaryColor', e.target.value)}
                  className="w-12 h-12 rounded cursor-pointer bg-transparent"
                />
                <Input
                  value={settings.secondaryColor}
                  onChange={(e) => updateSetting('secondaryColor', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Accent Color</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={settings.accentColor}
                  onChange={(e) => updateSetting('accentColor', e.target.value)}
                  className="w-12 h-12 rounded cursor-pointer bg-transparent"
                />
                <Input
                  value={settings.accentColor}
                  onChange={(e) => updateSetting('accentColor', e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="mt-6">
            <label className="block text-sm text-gray-400 mb-2">Logo URL</label>
            <Input
              value={settings.siteLogo}
              onChange={(e) => updateSetting('siteLogo', e.target.value)}
              placeholder="https://example.com/logo.png"
            />
          </div>
        </Card>
      )}

      {/* Payment Settings */}
      {activeTab === 'payment' && (
        <Card className="p-6">
          <h3 className="font-cyber text-xl text-white mb-6">Payment Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => updateSetting('currency', e.target.value)}
                className="w-full px-4 py-3 bg-zzz-gray-800 border border-zzz-gray-600 rounded-lg text-white focus:outline-none focus:border-zzz-accent"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
            <Input
              label="Minimum Deposit"
              type="number"
              value={settings.minDeposit.toString()}
              onChange={(e) => updateSetting('minDeposit', parseFloat(e.target.value) || 0)}
            />
            <Input
              label="Maximum Deposit"
              type="number"
              value={settings.maxDeposit.toString()}
              onChange={(e) => updateSetting('maxDeposit', parseFloat(e.target.value) || 0)}
            />
          </div>
          <div className="mt-6">
            <label className="block text-sm text-gray-400 mb-3">Payment Methods</label>
            <div className="flex flex-wrap gap-3">
              {['crypto', 'paypal', 'card', 'bank'].map(method => (
                <label key={method} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.paymentMethods.includes(method)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        updateSetting('paymentMethods', [...settings.paymentMethods, method]);
                      } else {
                        updateSetting('paymentMethods', settings.paymentMethods.filter(m => m !== method));
                      }
                    }}
                    className="w-5 h-5 rounded bg-zzz-gray-800 border-zzz-gray-600 text-zzz-accent focus:ring-zzz-accent"
                  />
                  <span className="text-white capitalize">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <Card className="p-6">
          <h3 className="font-cyber text-xl text-white mb-6">Notification Settings</h3>
          <div className="space-y-6">
            <div>
              <label className="flex items-center space-x-3 cursor-pointer mb-4">
                <input
                  type="checkbox"
                  checked={settings.announcementEnabled}
                  onChange={(e) => updateSetting('announcementEnabled', e.target.checked)}
                  className="w-5 h-5 rounded bg-zzz-gray-800 border-zzz-gray-600 text-zzz-accent focus:ring-zzz-accent"
                />
                <span className="text-white">Enable Announcement Banner</span>
              </label>
              <textarea
                value={settings.announcementText}
                onChange={(e) => updateSetting('announcementText', e.target.value)}
                placeholder="Enter announcement text..."
                rows={3}
                className="w-full px-4 py-3 bg-zzz-gray-800 border border-zzz-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-zzz-accent"
                disabled={!settings.announcementEnabled}
              />
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
