import React, { useState } from 'react';
import { Lock, MapPin, Plus, Trash2, Upload } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { uploadImageSmart } from '../../lib/supabase';
import { ImageUploadField } from './AdminMediaHelpers';

export const OffersAndNewsTab: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { config, setConfig } = useSite();
  const [uploadingGalleryIdx, setUploadingGalleryIdx] = useState<number | null>(null);

  const handleGalleryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    newsIdx: number
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGalleryIdx(newsIdx);
    try {
      const results = await Promise.all(
        files.map((file) => uploadImageSmart(file, 'news-gallery'))
      );
      const urls = results.map((r) => r.url);
      const anyWarning = results.some((r) => r.warning);
      setConfig((prev) => {
        const next = [...prev.news];
        const item = next[newsIdx];
        next[newsIdx] = { ...item, gallery: [...item.gallery, ...urls] };
        return { ...prev, news: next };
      });
      onNotify(
        anyWarning
          ? `Added ${files.length} gallery photo(s), but cloud upload failed for some — check Supabase Storage bucket.`
          : `Added ${files.length} gallery photo(s)!`
      );
    } finally {
      setUploadingGalleryIdx(null);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-8">
      {/* Offers Manager */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-extrabold text-slate-900">
              Branch Offers & Promotions
            </h2>
            <p className="text-xs text-slate-500">
              Upload promotional banners, toggle visibility, or remove expired offers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfig((prev) => ({
                ...prev,
                offers: [
                  {
                    id: `offer-${Date.now()}`,
                    title: { en: 'New Special Offer', si: 'නව විශේෂ දීමනාවක්', ta: 'புதிய சலுகை' },
                    description: {
                      en: 'Describe your offer or branch campaign here.',
                      si: 'දීමනාව පිළිබඳ විස්තර මෙහි ඇතුළත් කරන්න.',
                      ta: 'சலுகை விவரங்களை இங்கே சேர்க்கவும்.',
                    },
                    badge: { en: 'Featured', si: 'විශේෂ', ta: 'சிறப்பு' },
                    imageUrl: '',
                    active: true,
                  },
                  ...prev.offers,
                ],
              }));
              onNotify('Added a new offer card');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Offer</span>
          </button>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {config.offers.map((offer, idx) => (
            <div key={offer.id} className="space-y-3 rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={offer.active}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.offers];
                        next[idx] = { ...offer, active: e.target.checked };
                        return { ...prev, offers: next };
                      })
                    }
                  />
                  <span>Active on Website</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({
                      ...prev,
                      offers: prev.offers.filter((o) => o.id !== offer.id),
                    }));
                    onNotify('Offer deleted');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Offer</span>
                </button>
              </div>

              <input
                type="text"
                value={offer.title.en}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.offers];
                    next[idx] = { ...offer, title: { ...offer.title, en: e.target.value } };
                    return { ...prev, offers: next };
                  })
                }
                placeholder="Offer title (EN)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <input
                type="text"
                value={offer.title.si}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.offers];
                    next[idx] = { ...offer, title: { ...offer.title, si: e.target.value } };
                    return { ...prev, offers: next };
                  })
                }
                placeholder="Offer title (Sinhala)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={offer.description.en}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.offers];
                    next[idx] = {
                      ...offer,
                      description: { ...offer.description, en: e.target.value },
                    };
                    return { ...prev, offers: next };
                  })
                }
                placeholder="Offer description (EN)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />

              <ImageUploadField
                label="Offer Banner Image"
                imageUrl={offer.imageUrl}
                folder="offers"
                onUpload={(dataUrl) => {
                  setConfig((prev) => {
                    const next = [...prev.offers];
                    next[idx] = { ...offer, imageUrl: dataUrl };
                    return { ...prev, offers: next };
                  });
                  onNotify('Offer banner uploaded!');
                }}
                onDelete={() => {
                  setConfig((prev) => {
                    const next = [...prev.offers];
                    next[idx] = { ...offer, imageUrl: '' };
                    return { ...prev, offers: next };
                  });
                  onNotify('Offer banner removed');
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* News & Gallery Manager */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-extrabold text-slate-900">
              News, Events & Photo Gallery
            </h2>
            <p className="text-xs text-slate-500">
              Post branch announcements, upload cover photos, and manage event gallery images.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfig((prev) => ({
                ...prev,
                news: [
                  {
                    id: `news-${Date.now()}`,
                    category: { en: 'Announcement', si: 'දැනුම්දීම', ta: 'அறிவிப்பு' },
                    date: new Date().toISOString().slice(0, 10),
                    title: {
                      en: 'New SMART LOAN Announcement',
                      si: 'නව SMART LOAN පුවතක්',
                      ta: 'புதிய தகவல்',
                    },
                    excerpt: {
                      en: 'Short summary shown on the news card.',
                      si: 'පුවත් කාඩ්පතේ පෙන්වන කෙටි සාරාංශය.',
                      ta: 'சுருக்கம்.',
                    },
                    fullText: {
                      en: 'Full article text shown when a visitor clicks Read Full Story.',
                      si: 'සම්පූර්ණ විස්තරය මෙහි ඇතුළත් කරන්න.',
                      ta: 'முழு விவரங்கள்.',
                    },
                    coverImage: '',
                    gallery: [],
                  },
                  ...prev.news,
                ],
              }));
              onNotify('Added a new news article');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add News Post</span>
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {config.news.map((item, idx) => (
            <div key={item.id} className="rounded-xl border border-slate-200 p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={item.date}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.news];
                        next[idx] = { ...item, date: e.target.value };
                        return { ...prev, news: next };
                      })
                    }
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={item.category.en}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.news];
                        next[idx] = { ...item, category: { ...item.category, en: e.target.value } };
                        return { ...prev, news: next };
                      })
                    }
                    placeholder="Category"
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({
                      ...prev,
                      news: prev.news.filter((n) => n.id !== item.id),
                    }));
                    onNotify('News post deleted');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Post</span>
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="text"
                  value={item.title.en}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.news];
                      next[idx] = { ...item, title: { ...item.title, en: e.target.value } };
                      return { ...prev, news: next };
                    })
                  }
                  placeholder="Headline (EN)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
                />
                <input
                  type="text"
                  value={item.title.si}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.news];
                      next[idx] = { ...item, title: { ...item.title, si: e.target.value } };
                      return { ...prev, news: next };
                    })
                  }
                  placeholder="Headline (Sinhala)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <textarea
                  rows={2}
                  value={item.excerpt.en}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.news];
                      next[idx] = { ...item, excerpt: { ...item.excerpt, en: e.target.value } };
                      return { ...prev, news: next };
                    })
                  }
                  placeholder="Short excerpt (EN)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  value={item.fullText.en}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.news];
                      next[idx] = { ...item, fullText: { ...item.fullText, en: e.target.value } };
                      return { ...prev, news: next };
                    })
                  }
                  placeholder="Full story (EN)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <ImageUploadField
                  label="Cover Photo"
                  imageUrl={item.coverImage}
                  folder="news-cover"
                  onUpload={(dataUrl) => {
                    setConfig((prev) => {
                      const next = [...prev.news];
                      next[idx] = { ...item, coverImage: dataUrl };
                      return { ...prev, news: next };
                    });
                    onNotify('Cover photo uploaded!');
                  }}
                  onDelete={() => {
                    setConfig((prev) => {
                      const next = [...prev.news];
                      next[idx] = { ...item, coverImage: '' };
                      return { ...prev, news: next };
                    });
                    onNotify('Cover photo deleted');
                  }}
                />

                {/* Gallery Photos */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">
                      Gallery Photos ({item.gallery.length})
                    </span>
                    <label
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white ${
                        uploadingGalleryIdx === idx
                          ? 'cursor-not-allowed bg-slate-400'
                          : 'bg-slate-900 hover:bg-slate-800'
                      }`}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploadingGalleryIdx === idx ? 'Uploading…' : 'Upload Photos'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleGalleryUpload(e, idx)}
                        disabled={uploadingGalleryIdx === idx}
                      />
                    </label>
                  </div>

                  {item.gallery.length > 0 ? (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {item.gallery.map((photo, gIdx) => (
                        <div key={gIdx} className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white">
                          <img src={photo} alt="" className="h-20 w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => {
                              setConfig((prev) => {
                                const next = [...prev.news];
                                next[idx] = {
                                  ...item,
                                  gallery: item.gallery.filter((_, i) => i !== gIdx),
                                };
                                return { ...prev, news: next };
                              });
                              onNotify('Gallery photo deleted');
                            }}
                            className="absolute right-1 top-1 rounded bg-rose-600 p-1 text-white shadow"
                            title="Delete photo"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-slate-400">
                      No gallery photos uploaded yet. You can select multiple images at once.
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const BranchesAndContactTab: React.FC<{
  isSuperAdmin: boolean;
  onNotify: (msg: string) => void;
}> = ({ isSuperAdmin, onNotify }) => {
  const { config, setConfig } = useSite();

  return (
    <div className="space-y-8">
      {/* Branches */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-extrabold text-slate-900">
              Branch Locations ({config.branches.length})
            </h2>
            <p className="text-xs text-slate-500">
              Update branch names, addresses, phone numbers, and hours. Adding or deleting branches requires Super Admin.
            </p>
          </div>
          {isSuperAdmin ? (
            <button
              type="button"
              onClick={() => {
                setConfig((prev) => ({
                  ...prev,
                  branches: [
                    ...prev.branches,
                    {
                      id: `branch-${Date.now()}`,
                      name: { en: 'New Branch', si: 'නව ශාඛාව', ta: 'புதிய கிளை' },
                      isHeadOffice: false,
                      address: 'Branch Street Address, Town',
                      phone: '+94 77 000 0000',
                      hours: 'Mon–Fri 8:30 AM – 5:00 PM | Sat 8:30 AM – 1:00 PM',
                      mapUrl: 'https://maps.google.com',
                    },
                  ],
                }));
                onNotify('Added new branch');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Branch</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
              <Lock className="h-3.5 w-3.5" />
              <span>Add / Delete Branch: Super Admin Only</span>
            </span>
          )}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {config.branches.map((branch, idx) => (
            <div key={branch.id} className="space-y-3 rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{branch.isHeadOffice ? 'Head Office' : `Branch #${idx + 1}`}</span>
                </div>
                {isSuperAdmin && (
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <input
                        type="checkbox"
                        checked={branch.isHeadOffice}
                        onChange={(e) =>
                          setConfig((prev) => {
                            const next = [...prev.branches];
                            next[idx] = { ...branch, isHeadOffice: e.target.checked };
                            return { ...prev, branches: next };
                          })
                        }
                      />
                      <span>Head Office</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setConfig((prev) => ({
                          ...prev,
                          branches: prev.branches.filter((b) => b.id !== branch.id),
                        }));
                        onNotify('Branch deleted');
                      }}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <label className="block text-[11px] font-bold text-slate-600">
                  Branch Name (EN)
                  <input
                    type="text"
                    value={branch.name.en}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.branches];
                        next[idx] = { ...branch, name: { ...branch.name, en: e.target.value } };
                        return { ...prev, branches: next };
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-slate-900"
                  />
                </label>
                <label className="block text-[11px] font-bold text-slate-600">
                  Branch Name (Sinhala)
                  <input
                    type="text"
                    value={branch.name.si}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.branches];
                        next[idx] = { ...branch, name: { ...branch.name, si: e.target.value } };
                        return { ...prev, branches: next };
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </label>
              </div>

              <label className="block text-[11px] font-bold text-slate-600">
                Address
                <input
                  type="text"
                  value={branch.address}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.branches];
                      next[idx] = { ...branch, address: e.target.value };
                      return { ...prev, branches: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <label className="block text-[11px] font-bold text-slate-600">
                  Phone Number
                  <input
                    type="text"
                    value={branch.phone}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.branches];
                        next[idx] = { ...branch, phone: e.target.value };
                        return { ...prev, branches: next };
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-slate-900"
                  />
                </label>
                <label className="block text-[11px] font-bold text-slate-600">
                  Google Maps URL
                  <input
                    type="url"
                    value={branch.mapUrl}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.branches];
                        next[idx] = { ...branch, mapUrl: e.target.value };
                        return { ...prev, branches: next };
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </label>
              </div>

              <label className="block text-[11px] font-bold text-slate-600">
                Branch Hours
                <input
                  type="text"
                  value={branch.hours}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.branches];
                      next[idx] = { ...branch, hours: e.target.value };
                      return { ...prev, branches: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Global Contact Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-heading text-lg font-extrabold text-slate-900">
          Main Hotline, WhatsApp & Email
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block text-xs font-bold text-slate-700">
            Primary Phone
            <input
              type="text"
              value={config.contact.primaryPhone}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, primaryPhone: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            WhatsApp Number (with country code)
            <input
              type="text"
              value={config.contact.whatsappNumber}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, whatsappNumber: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Official Email
            <input
              type="email"
              value={config.contact.email}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, email: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Facebook Page URL
            <input
              type="url"
              value={config.contact.facebookUrl}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, facebookUrl: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Weekday Hours
            <input
              type="text"
              value={config.contact.weekdayHours}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, weekdayHours: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Saturday Hours
            <input
              type="text"
              value={config.contact.saturdayHours}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, saturdayHours: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export const DirectorsTab: React.FC<{
  isSuperAdmin: boolean;
  onNotify: (msg: string) => void;
}> = ({ isSuperAdmin, onNotify }) => {
  const { config, setConfig } = useSite();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Board of Directors ({config.directors.length})
          </h2>
          <p className="text-xs text-slate-500">
            Upload photos, update names, roles, and details shown in the Board of Directors section at the bottom of the website.
          </p>
        </div>
        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => {
              setConfig((prev) => ({
                ...prev,
                directors: [
                  ...prev.directors,
                  {
                    id: `director-${Date.now()}`,
                    name: { en: 'New Director', si: 'නව අධ්‍යක්ෂ', ta: 'புதிய இயக்குநர்' },
                    role: { en: 'Director', si: 'අධ්‍යක්ෂ', ta: 'இயக்குநர்' },
                    bio: {
                      en: 'Add director experience and leadership details here.',
                      si: 'අධ්‍යක්ෂවරයාගේ විස්තර මෙහි ඇතුළත් කරන්න.',
                      ta: 'இயக்குநர் விவரங்களை இங்கே சேர்க்கவும்.',
                    },
                    photoUrl: '',
                  },
                ],
              }));
              onNotify('Added new director card');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Director</span>
          </button>
        )}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {config.directors.map((director, idx) => (
          <div key={director.id} className="space-y-3 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                Director #{idx + 1}
              </span>
              {isSuperAdmin && config.directors.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({
                      ...prev,
                      directors: prev.directors.filter((d) => d.id !== director.id),
                    }));
                    onNotify('Director removed');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="block text-[11px] font-bold text-slate-600">
                Name (English)
                <input
                  type="text"
                  value={director.name.en}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.directors];
                      next[idx] = { ...director, name: { ...director.name, en: e.target.value } };
                      return { ...prev, directors: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-slate-900"
                />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                Name (Sinhala)
                <input
                  type="text"
                  value={director.name.si}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.directors];
                      next[idx] = { ...director, name: { ...director.name, si: e.target.value } };
                      return { ...prev, directors: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="block text-[11px] font-bold text-slate-600">
                Role / Position (English)
                <input
                  type="text"
                  value={director.role.en}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.directors];
                      next[idx] = { ...director, role: { ...director.role, en: e.target.value } };
                      return { ...prev, directors: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                Role / Position (Sinhala)
                <input
                  type="text"
                  value={director.role.si}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.directors];
                      next[idx] = { ...director, role: { ...director.role, si: e.target.value } };
                      return { ...prev, directors: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
            </div>

            <label className="block text-[11px] font-bold text-slate-600">
              Details / Bio (English)
              <textarea
                rows={2}
                value={director.bio.en}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.directors];
                    next[idx] = { ...director, bio: { ...director.bio, en: e.target.value } };
                    return { ...prev, directors: next };
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
              />
            </label>

            <label className="block text-[11px] font-bold text-slate-600">
              Details / Bio (Sinhala)
              <textarea
                rows={2}
                value={director.bio.si}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.directors];
                    next[idx] = { ...director, bio: { ...director.bio, si: e.target.value } };
                    return { ...prev, directors: next };
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
              />
            </label>

            <ImageUploadField
              label="Director Photo"
              imageUrl={director.photoUrl}
              folder="directors"
              onUpload={(dataUrl) => {
                setConfig((prev) => {
                  const next = [...prev.directors];
                  next[idx] = { ...director, photoUrl: dataUrl };
                  return { ...prev, directors: next };
                });
                onNotify(`Uploaded photo for ${director.name.en}`);
              }}
              onDelete={() => {
                setConfig((prev) => {
                  const next = [...prev.directors];
                  next[idx] = { ...director, photoUrl: '' };
                  return { ...prev, directors: next };
                });
                onNotify('Director photo removed');
              }}
              emptyHint="Upload a portrait or passport-style photo for this director."
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export const ManagersTab: React.FC<{
  isSuperAdmin: boolean;
  onNotify: (msg: string) => void;
}> = ({ isSuperAdmin, onNotify }) => {
  const { config, setConfig } = useSite();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Management Team / Managers ({config.managers.length})
          </h2>
          <p className="text-xs text-slate-500">
            Edit each manager&apos;s name, designation (Branch / Recovery / Operation Manager), and upload or replace their square photo.
          </p>
        </div>
        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => {
              setConfig((prev) => ({
                ...prev,
                managers: [
                  ...prev.managers,
                  {
                    id: `manager-${Date.now()}`,
                    name: { en: 'New Manager', si: 'නව කළමනාකරු', ta: 'புதிய மேலாளர்' },
                    designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
                    photoUrl: '',
                  },
                ],
              }));
              onNotify('Added new manager card');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Manager</span>
          </button>
        )}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {config.managers.map((manager, idx) => (
          <div key={manager.id} className="space-y-3 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                Manager #{idx + 1}
              </span>
              {isSuperAdmin && config.managers.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({
                      ...prev,
                      managers: prev.managers.filter((m) => m.id !== manager.id),
                    }));
                    onNotify('Manager removed');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="block text-[11px] font-bold text-slate-600">
                Name (English)
                <input
                  type="text"
                  value={manager.name.en}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.managers];
                      next[idx] = { ...manager, name: { ...manager.name, en: e.target.value } };
                      return { ...prev, managers: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-slate-900"
                />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                Name (Sinhala)
                <input
                  type="text"
                  value={manager.name.si}
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.managers];
                      next[idx] = { ...manager, name: { ...manager.name, si: e.target.value } };
                      return { ...prev, managers: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="block text-[11px] font-bold text-slate-600">
                Designation / Role (English)
                <input
                  type="text"
                  value={manager.designation.en}
                  placeholder="e.g. Branch Manager — Gampaha"
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.managers];
                      next[idx] = {
                        ...manager,
                        designation: { ...manager.designation, en: e.target.value },
                      };
                      return { ...prev, managers: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                Designation / Role (Sinhala)
                <input
                  type="text"
                  value={manager.designation.si}
                  placeholder="උදා: ශාඛා කළමනාකරු — ගම්පහ"
                  onChange={(e) =>
                    setConfig((prev) => {
                      const next = [...prev.managers];
                      next[idx] = {
                        ...manager,
                        designation: { ...manager.designation, si: e.target.value },
                      };
                      return { ...prev, managers: next };
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </label>
            </div>

            <ImageUploadField
              label="Manager Photo (Square)"
              imageUrl={manager.photoUrl}
              folder="managers"
              onUpload={(dataUrl) => {
                setConfig((prev) => {
                  const next = [...prev.managers];
                  next[idx] = { ...manager, photoUrl: dataUrl };
                  return { ...prev, managers: next };
                });
                onNotify(`Uploaded photo for ${manager.name.en}`);
              }}
              onDelete={() => {
                setConfig((prev) => {
                  const next = [...prev.managers];
                  next[idx] = { ...manager, photoUrl: '' };
                  return { ...prev, managers: next };
                });
                onNotify('Manager photo removed');
              }}
              emptyHint="Upload a square portrait photo for this manager."
            />
          </div>
        ))}
      </div>
    </div>
  );
};
