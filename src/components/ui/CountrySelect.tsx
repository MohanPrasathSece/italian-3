import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMemo } from "react";

export type Country = {
  name: string;
  code: string;
  dialCode: string;
  regex: RegExp;
  example: string;
};

export const COUNTRIES: Country[] = [
  { name: "Svizzera", code: "CH", dialCode: "41", regex: /^(0041|\+41|0)?([1-9]\d{8})$/, example: "+41791234567" },
  { name: "Francia", code: "FR", dialCode: "33", regex: /^(0033|\+33|0)?([1-9]\d{8})$/, example: "+33612345678" },
  { name: "Belgio", code: "BE", dialCode: "32", regex: /^(0032|\+32|0)?([1-9]\d{8})$/, example: "+32470123456" },
  { name: "Canada", code: "CA", dialCode: "1", regex: /^(001|\+1)?([2-9]\d{9})$/, example: "+14161234567" },
  { name: "Stati Uniti", code: "US", dialCode: "1", regex: /^(001|\+1)?([2-9]\d{9})$/, example: "+12121234567" },
  { name: "Regno Unito", code: "GB", dialCode: "44", regex: /^(0044|\+44|0)?(7\d{9})$/, example: "+447712345678" },
  { name: "Germania", code: "DE", dialCode: "49", regex: /^(0049|\+49|0)?([1-9]\d{9,10})$/, example: "+4915112345678" },
  { name: "Spagna", code: "ES", dialCode: "34", regex: /^(0034|\+34)?([67]\d{8})$/, example: "+34612345678" },
  { name: "Italia", code: "IT", dialCode: "39", regex: /^(0039|\+39)?([3]\d{8,9})$/, example: "+393123456789" },
  { name: "Paesi Bassi", code: "NL", dialCode: "31", regex: /^(0031|\+31|0)?([6]\d{8})$/, example: "+31612345678" },
  { name: "Svezia", code: "SE", dialCode: "46", regex: /^(0046|\+46|0)?([7]\d{8})$/, example: "+46701234567" },
  { name: "Australia", code: "AU", dialCode: "61", regex: /^(0061|\+61|0)?([4]\d{8})$/, example: "+61412345678" },
  { name: "India", code: "IN", dialCode: "91", regex: /^(0091|\+91)?([6-9]\d{9})$/, example: "+919123456789" },
  { name: "Emirati Arabi Uniti", code: "AE", dialCode: "971", regex: /^(00971|\+971|0)?([5]\d{8})$/, example: "+971501234567" },
  { name: "Singapore", code: "SG", dialCode: "65", regex: /^(0065|\+65)?([89]\d{7})$/, example: "+6581234567" },
  { name: "Sudafrica", code: "ZA", dialCode: "27", regex: /^(0027|\+27|0)?([6-8]\d{8})$/, example: "+27821234567" },
  { name: "Brasile", code: "BR", dialCode: "55", regex: /^(0055|\+55)?([1-9]{2}[9]\d{8})$/, example: "+5511912345678" },
  { name: "Messico", code: "MX", dialCode: "52", regex: /^(0052|\+52)?([1-9]\d{9})$/, example: "+525512345678" },
  { name: "Giappone", code: "JP", dialCode: "81", regex: /^(0081|\+81|0)?([789]0\d{8})$/, example: "+819012345678" },
  { name: "Cipro", code: "CY", dialCode: "357", regex: /^(00357|\+357)?([9]\d{7})$/, example: "+35799123456" }
];

export function getCountryByCode(code: string) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
}

export function validatePhone(phone: string, countryCode: string) {
  const country = getCountryByCode(countryCode);
  // strip all non digit/plus for simple check
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  return country.regex.test(cleanPhone);
}

export function formatPhoneForCRM(phone: string, countryCode: string) {
  const country = getCountryByCode(countryCode);
  let cleanPhone = phone.replace(/[^0-9+]/g, '');
  // Extract just the local part by removing any existing prefix
  // Simplified formatting:
  const match = cleanPhone.match(country.regex);
  if (match && match.length > 2) {
    const localPart = match[2];
    return `00${country.dialCode}${localPart}`;
  }
  return cleanPhone; // fallback
}

export function formatPhoneForBlob(phone: string, countryCode: string) {
  const country = getCountryByCode(countryCode);
  let cleanPhone = phone.replace(/[^0-9+]/g, '');
  const match = cleanPhone.match(country.regex);
  if (match && match.length > 2) {
    const localPart = match[2];
    return `+${country.dialCode}${localPart}`;
  }
  return cleanPhone; // fallback
}

interface CountrySelectProps {
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
}

export function CountrySelect({ value, onChange, disabled }: CountrySelectProps) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger className="w-full bg-background/50 border-border/50 text-foreground transition-colors hover:bg-background/80 focus:ring-1 focus:ring-primary h-10">
        <SelectValue placeholder="Select Country" />
      </SelectTrigger>
      <SelectContent className="bg-background/95 backdrop-blur-md border-border/50 max-h-60 overflow-y-auto">
        {COUNTRIES.map((c) => (
          <SelectItem key={c.code} value={c.code} className="cursor-pointer">
             <span className="flex items-center gap-2">
                <span className="text-muted-foreground w-8">+{c.dialCode}</span>
                <span>{c.name}</span>
             </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
