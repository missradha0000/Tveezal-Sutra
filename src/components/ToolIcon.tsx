import {
  Activity,
  AlignLeft,
  BadgeCheck,
  Binary,
  Braces,
  Cake,
  CalendarDays,
  CaseSensitive,
  Crop,
  Eraser,
  EyeOff,
  FileCode2,
  FileImage,
  FileMinus,
  FileSpreadsheet,
  FileStack,
  GitCompare,
  Hash,
  Image,
  ImageDown,
  Images,
  KeyRound,
  Landmark,
  ListFilter,
  ListOrdered,
  Lock,
  Mic,
  Minimize2,
  Percent,
  PiggyBank,
  Pilcrow,
  Pipette,
  QrCode,
  Receipt,
  RefreshCw,
  Replace,
  RotateCw,
  Ruler,
  Scaling,
  ScanText,
  Scissors,
  Stamp,
  Tag,
  Timer,
  TrendingUp,
  Type,
  Unlock,
  UserSquare2,
  Volume2,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import type { ToolIconName } from '../data/tools';

const ICON_MAP: Record<ToolIconName, LucideIcon> = {
  FileStack,
  Scissors,
  Minimize2,
  Images,
  FileImage,
  RotateCw,
  FileMinus,
  ListOrdered,
  Stamp,
  Lock,
  Unlock,
  FileSpreadsheet,
  Eraser,
  ImageDown,
  Scaling,
  Crop,
  ScanText,
  RefreshCw,
  Image,
  UserSquare2,
  BadgeCheck,
  Pipette,
  EyeOff,
  FileCode2,
  Hash,
  CaseSensitive,
  Volume2,
  Mic,
  ListFilter,
  GitCompare,
  Type,
  Pilcrow,
  Replace,
  AlignLeft,
  Cake,
  Landmark,
  TrendingUp,
  Receipt,
  Percent,
  Tag,
  Activity,
  CalendarDays,
  PiggyBank,
  Ruler,
  QrCode,
  KeyRound,
  Youtube,
  Braces,
  Binary,
  Timer,
};

interface ToolIconProps {
  name: ToolIconName;
  className?: string;
  strokeWidth?: number;
}

export function ToolIcon({
  name,
  className = 'w-5 h-5',
  strokeWidth = 2.45,
}: ToolIconProps) {
  const Icon = ICON_MAP[name];
  return (
    <Icon
      className={className}
      strokeWidth={strokeWidth}
      fill="currentColor"
      fillOpacity={0.2}
      aria-hidden="true"
    />
  );
}
