import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, UserCheck, AlertTriangle, Phone, FileText, CheckCircle2, Upload, X, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import MobileLayout from '@/components/layout/MobileLayout';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';

interface VerificationState {
  phone: boolean;
  idVerified: boolean;
  addressVerified: boolean;
  idFile: string | null;
  addressFile: string | null;
}

const Safety: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useApp();

  const [verification, setVerification] = useState<VerificationState>({
    phone: true,
    idVerified: false,
    addressVerified: false,
    idFile: null,
    addressFile: null,
  });

  const [showIdForm, setShowIdForm] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showEmergencyForm, setShowEmergencyForm] = useState(false);

  const [idNumber, setIdNumber] = useState('');
  const [idType, setIdType] = useState('aadhaar');
  const [addressLine, setAddressLine] = useState('');
  const [addressCity, setAddressCity] = useState('');
  const [addressPincode, setAddressPincode] = useState('');

  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('');
  const [emergencySaved, setEmergencySaved] = useState(false);

  const handleIdVerify = () => {
    if (!idNumber || idNumber.length < 6) {
      toast.error('Please enter a valid ID number');
      return;
    }
    setVerification(prev => ({ ...prev, idVerified: true, idFile: idType }));
    setShowIdForm(false);
    toast.success('ID verification submitted!', {
      description: 'Your ID will be verified within 24 hours.',
    });
  };

  const handleAddressVerify = () => {
    if (!addressLine || !addressCity || !addressPincode) {
      toast.error('Please fill all address fields');
      return;
    }
    setVerification(prev => ({ ...prev, addressVerified: true, addressFile: 'submitted' }));
    setShowAddressForm(false);
    toast.success('Address proof submitted!', {
      description: 'Your address will be verified within 24 hours.',
    });
  };

  const handleEmergencySave = () => {
    if (!emergencyName || !emergencyPhone || !emergencyRelation) {
      toast.error('Please fill all emergency contact fields');
      return;
    }
    if (emergencyPhone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    setEmergencySaved(true);
    setShowEmergencyForm(false);
    toast.success('Emergency contact saved!', {
      description: `${emergencyName} has been set as your emergency contact.`,
    });
  };

  const verificationItems = [
    {
      icon: Phone,
      label: 'Phone Verified',
      status: verification.phone ? 'verified' : 'pending',
      description: `+91 ${user?.phone || '98XXX XXXXX'}`,
    },
    {
      icon: UserCheck,
      label: 'ID Verification',
      status: verification.idVerified ? 'verified' : 'pending',
      description: verification.idVerified ? `${idType.toUpperCase()} verified` : 'Upload a government ID for trust',
    },
    {
      icon: FileText,
      label: 'Address Proof',
      status: verification.addressVerified ? 'verified' : 'pending',
      description: verification.addressVerified ? `${addressLine}, ${addressCity}` : 'Verify your residential address',
    },
  ];

  const safetyFeatures = [
    {
      icon: Shield,
      title: 'Verified Users',
      description: 'All users go through a verification process before they can post or accept jobs.',
    },
    {
      icon: AlertTriangle,
      title: 'Report & Block',
      description: 'Instantly report suspicious activity or block users for your safety.',
    },
    {
      icon: Phone,
      title: 'Emergency Contact',
      description: 'Set up an emergency contact that can be reached with one tap during a job.',
    },
  ];

  return (
    <MobileLayout showNav={false}>
      <div className="sticky top-0 z-10 glass border-b border-border/50 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display text-lg font-semibold text-foreground">Safety Center</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Verification Status */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Your Verification
          </h2>
          <Card className="divide-y divide-border/50 overflow-hidden">
            {verificationItems.map((item, idx) => {
              const Icon = item.icon;
              const isVerified = item.status === 'verified';
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isVerified ? 'bg-success/10' : 'bg-secondary'}`}>
                      <Icon className={`w-5 h-5 ${isVerified ? 'text-success' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {isVerified ? (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        if (idx === 1) setShowIdForm(true);
                        if (idx === 2) setShowAddressForm(true);
                      }}
                    >
                      Verify
                    </Button>
                  )}
                </div>
              );
            })}
          </Card>
        </div>

        {/* ID Verification Form */}
        {showIdForm && (
          <Card className="p-5 space-y-4 animate-scale-in border-primary/30">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary" />
                ID Verification
              </h3>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowIdForm(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">ID Type</Label>
                <div className="flex gap-2">
                  {['aadhaar', 'pan', 'voter-id'].map((type) => (
                    <Button
                      key={type}
                      type="button"
                      size="sm"
                      variant={idType === type ? 'default' : 'outline'}
                      onClick={() => setIdType(type)}
                      className="flex-1 text-xs capitalize"
                    >
                      {type === 'voter-id' ? 'Voter ID' : type.toUpperCase()}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">ID Number</Label>
                <Input
                  placeholder={idType === 'aadhaar' ? 'XXXX XXXX XXXX' : idType === 'pan' ? 'ABCDE1234F' : 'ABC1234567'}
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                />
              </div>

              <div className="p-3 rounded-xl border-2 border-dashed border-border bg-secondary/30 text-center">
                <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">Upload a photo of your ID</p>
                <p className="text-[10px] text-muted-foreground/70 mt-0.5">JPG, PNG up to 5MB</p>
              </div>

              <Button onClick={handleIdVerify} className="w-full gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Submit for Verification
              </Button>
            </div>
          </Card>
        )}

        {/* Address Proof Form */}
        {showAddressForm && (
          <Card className="p-5 space-y-4 animate-scale-in border-primary/30">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Address Proof
              </h3>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowAddressForm(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Address Line</Label>
                <Input
                  placeholder="e.g., #42, 3rd Cross, 6th Block"
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">City</Label>
                  <Input
                    placeholder="Bangalore"
                    value={addressCity}
                    onChange={(e) => setAddressCity(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Pincode</Label>
                  <Input
                    placeholder="560001"
                    value={addressPincode}
                    onChange={(e) => setAddressPincode(e.target.value)}
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl border-2 border-dashed border-border bg-secondary/30 text-center">
                <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">Upload address proof document</p>
                <p className="text-[10px] text-muted-foreground/70 mt-0.5">Utility bill, rental agreement, etc.</p>
              </div>

              <Button onClick={handleAddressVerify} className="w-full gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Submit Address Proof
              </Button>
            </div>
          </Card>
        )}

        {/* Safety Features */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Safety Features
          </h2>
          <div className="space-y-3">
            {safetyFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-foreground mb-1">{feature.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Emergency Contact */}
        <Card className="p-5 border-destructive/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
              <Phone className="w-5 h-5 text-destructive" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Emergency Contact</h3>
              {emergencySaved ? (
                <p className="text-xs text-success">{emergencyName} • {emergencyRelation}</p>
              ) : (
                <p className="text-xs text-muted-foreground">Not set up yet</p>
              )}
            </div>
            {emergencySaved && (
              <CheckCircle2 className="w-5 h-5 text-success" />
            )}
          </div>

          {emergencySaved && !showEmergencyForm && (
            <div className="mb-3 p-3 rounded-xl bg-secondary/50 space-y-1">
              <p className="text-sm text-foreground font-medium">{emergencyName}</p>
              <p className="text-xs text-muted-foreground">+91 {emergencyPhone}</p>
              <p className="text-xs text-muted-foreground capitalize">{emergencyRelation}</p>
            </div>
          )}

          {showEmergencyForm ? (
            <div className="space-y-3 animate-scale-in">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Contact Name</Label>
                <Input
                  placeholder="e.g., Mom, Dad, Friend"
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Phone Number</Label>
                <Input
                  placeholder="+91 98XXX XXXXX"
                  type="tel"
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Relationship</Label>
                <div className="flex gap-2 flex-wrap">
                  {['parent', 'sibling', 'spouse', 'friend'].map((rel) => (
                    <Button
                      key={rel}
                      type="button"
                      size="sm"
                      variant={emergencyRelation === rel ? 'default' : 'outline'}
                      onClick={() => setEmergencyRelation(rel)}
                      className="text-xs capitalize"
                    >
                      {rel}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setShowEmergencyForm(false)}>
                  Cancel
                </Button>
                <Button className="flex-1 gap-1" onClick={handleEmergencySave}>
                  <Save className="w-4 h-4" />
                  Save
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowEmergencyForm(true)}
            >
              {emergencySaved ? 'Update Emergency Contact' : 'Set Up Emergency Contact'}
            </Button>
          )}
        </Card>
      </div>
    </MobileLayout>
  );
};

export default Safety;
