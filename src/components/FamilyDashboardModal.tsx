import React, { useState } from 'react';
import { 
  X, 
  UserCheck, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Download, 
  MessageSquare, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Phone
} from 'lucide-react';
import { BookingRequest } from '../types';

interface FamilyDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingRequest[];
  onNewBookingClick: () => void;
}

export const FamilyDashboardModal: React.FC<FamilyDashboardModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onNewBookingClick
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'sessions' | 'documents' | 'contact'>('sessions');
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const handleDownloadAttestation = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#FCFAF6] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-[#E8DDCD] relative space-y-6">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#554048] hover:text-[#5B132B] shadow-sm z-20 cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8DDCD]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#5B132B] text-white flex items-center justify-center shadow-md">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#460E21]">
                Espace Famille & Suivi Pédagogique
              </h2>
              <p className="text-xs text-[#554048]">
                Gérez vos cours, plannings et attestations de crédit d'impôt 50%.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onNewBookingClick();
            }}
            className="px-4 py-2 rounded-xl bg-[#A8452D] hover:bg-[#883622] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Nouveau cours</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E8DDCD] gap-4 text-xs font-bold">
          <button
            onClick={() => setActiveTab('sessions')}
            className={`pb-2.5 transition-colors border-b-2 cursor-pointer ${
              activeTab === 'sessions'
                ? 'border-[#5B132B] text-[#5B132B]'
                : 'border-transparent text-gray-500 hover:text-[#5B132B]'
            }`}
          >
            Mes Cours & Plannings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`pb-2.5 transition-colors border-b-2 cursor-pointer ${
              activeTab === 'documents'
                ? 'border-[#5B132B] text-[#5B132B]'
                : 'border-transparent text-gray-500 hover:text-[#5B132B]'
            }`}
          >
            Attestations Fiscales URSSAF
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`pb-2.5 transition-colors border-b-2 cursor-pointer ${
              activeTab === 'contact'
                ? 'border-[#5B132B] text-[#5B132B]'
                : 'border-transparent text-gray-500 hover:text-[#5B132B]'
            }`}
          >
            Contacter ma Conseillère
          </button>
        </div>

        {/* Tab 1: Sessions List */}
        {activeTab === 'sessions' && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#E8DDCD] space-y-3">
                <Calendar className="w-10 h-10 text-gray-300 mx-auto" />
                <h4 className="font-bold text-sm text-[#460E21]">Aucun cours programmé pour le moment</h4>
                <p className="text-xs text-[#554048] max-w-sm mx-auto">
                  Sélectionnez une tutrice dans notre catalogue ou lancez le matching guidé pour planifier un premier cours d'essai.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onNewBookingClick();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#5B132B] text-white text-xs font-bold hover:bg-[#460E21] cursor-pointer"
                >
                  Trouver une tutrice maintenant
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-2xl bg-white border border-[#E8DDCD] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#460E21]">{b.subject}</span>
                        <span className="text-[10px] font-semibold bg-[#F7EBEF] text-[#5B132B] px-2 py-0.5 rounded-md">
                          {b.level.toUpperCase()}
                        </span>
                        <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          {b.status}
                        </span>
                      </div>

                      <div className="text-xs text-[#554048]">
                        Élève : <strong>{b.studentName}</strong> • Tutrice : <strong>{b.tutorName}</strong>
                      </div>

                      <div className="text-[11px] text-gray-500 flex items-center gap-3 pt-0.5">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#A8452D]" />
                          {b.preferredDays.join(', ')}
                        </span>
                        <span>•</span>
                        <span>{b.format === 'domicile' ? '🏠 À domicile' : '💻 Visio'}</span>
                      </div>
                    </div>

                    <div className="text-right sm:border-l sm:border-[#F3ECE1] sm:pl-4">
                      <div className="text-xs text-gray-400">Reste à charge</div>
                      <div className="text-base font-bold font-display text-[#5B132B]">
                        {b.netCostAfterTaxCredit}€ <span className="text-[10px] font-normal text-gray-500">/h net</span>
                      </div>
                      <div className="text-[10px] text-emerald-700 font-semibold">
                        (-50% Urssaf déduit)
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Documents */}
        {activeTab === 'documents' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-[#5B132B]" />
                  <div>
                    <h4 className="font-bold text-xs text-[#460E21]">Attestation Fiscale Annuelle Digitelles 2025/2026</h4>
                    <p className="text-[11px] text-gray-500">Certificat récapitulatif pour votre déclaration de revenus (Crédit d'impôt 50%)</p>
                  </div>
                </div>

                <button
                  onClick={handleDownloadAttestation}
                  className="px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F7EBEF] text-[#5B132B] border border-[#DEB4C1] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadSuccess ? 'Téléchargé !' : 'Télécharger (PDF)'}</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF3E0] border border-[#E8DDCD] text-xs text-[#460E21] space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-[#5B132B]">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Déclaration automatique Urssaf
              </div>
              <p className="text-[11px] text-[#554048]">
                Si vous avez activé l'Avance Immédiate, toutes vos dépenses ont déjà été transmises à l'administration fiscale. Le montant est pré-rempli dans la case 7DB de votre déclaration.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Contact Advisor */}
        {activeTab === 'contact' && (
          <div className="space-y-4 bg-white p-6 rounded-2xl border border-[#E8DDCD]">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-[#A8452D]" />
              <div>
                <h4 className="font-bold text-sm text-[#460E21]">Ligne directe Conseillères Familles</h4>
                <p className="text-xs text-gray-500">Disponible du lundi au samedi de 9h à 19h</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#DEB4C1] text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Téléphone prioritaire :</span>
                <a href="tel:0184805200" className="font-bold text-[#5B132B] hover:underline">01 84 80 52 00</a>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email dédié :</span>
                <span className="font-bold text-[#5B132B]">familles@digitelles.fr</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
