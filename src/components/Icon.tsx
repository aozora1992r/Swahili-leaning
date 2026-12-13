import {
  Armchair, ArrowDownToLine, ArrowUpFromLine, Bot, Bus, Calendar, CalendarDays, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleHelp, Clapperboard,
  Clock, CloudSun, Compass, CookingPot, Crown, Diamond, Ear, Flame, Gem, Gift, GraduationCap, Hand, HandHeart, Handshake, Hospital, House,
  Inbox, Layers, Link2, Lock, Map as MapIcon, MessageCircle, Mic, Newspaper, NotebookPen, PartyPopper, Pencil, Phone, PiggyBank, Puzzle, Radio,
  Repeat, Send, Settings, ShoppingBasket, Smartphone, Snowflake, Sparkles, Square, Star, Sun, Timer, TreePalm, Trophy, Turtle, TriangleAlert,
  Users, UsersRound, Volume2, X, XCircle, Brain, BookOpen, BookText, Briefcase, Coffee, Footprints, Ghost, Hourglass, Bird, Dumbbell,
  Mountain, Target, Siren, Play, Moon, Music, Headphones, Languages, Library, ClipboardPaste, ListChecks, MessageSquare,
  Rocket, User, FastForward, Stamp, ExternalLink, BookmarkPlus, Search, type LucideIcon,
} from 'lucide-react';

/** Every icon the app uses, by name. Content files refer to icons by these names. */
export const ICONS = {
  // navigation / chrome
  today: Sun, path: MapIcon, review: Repeat, speak: MessageCircle, me: User, settings: Settings, back: ChevronLeft, next: ChevronRight,
  // skills
  listen: Headphones, lesson: BookOpen, mic: Mic, volume: Volume2, slow: Turtle, ear: Ear, stop: Square, play: Play,
  // gamification
  flame: Flame, freeze: Snowflake, star: Star, trophy: Trophy, crown: Crown, gem: Gem, gift: Gift, party: PartyPopper, ghost: Ghost,
  target: Target, dumbbell: Dumbbell, sparkles: Sparkles, volcano: Mountain, brain: Brain, footprints: Footprints, rocket: Rocket,
  // status
  check: Check, checkCircle: CheckCircle2, cross: X, crossCircle: XCircle, warn: TriangleAlert, lock: Lock, hourglass: Hourglass, inbox: Inbox,
  // actions
  bot: Bot, pencil: Pencil, notebook: NotebookPen, send: Send, download: ArrowDownToLine, upload: ArrowUpFromLine, paste: ClipboardPaste,
  calendar: CalendarDays, clock: Clock, timer: Timer, cards: Layers, puzzle: Puzzle, link: Link2, help: CircleHelp,
  // content
  hand: Hand, thanks: HandHeart, handshake: Handshake, people: UsersRound, family: Users, food: CookingPot, compass: Compass, market: ShoppingBasket,
  bus: Bus, home: House, hospital: Hospital, siren: Siren, phone: Phone, smartphone: Smartphone, coffee: Coffee, briefcase: Briefcase,
  chat: MessageSquare, news: Newspaper, weather: CloudSun, owl: Bird, parrot: Bird, radio: Radio, video: Clapperboard, book: BookText, palm: TreePalm,
  school: GraduationCap, library: Library, languages: Languages, music: Music, moon: Moon, armchair: Armchair, piggy: PiggyBank, diamond: Diamond,
  fast: FastForward, calendarSimple: Calendar, tasks: ListChecks, stamp: Stamp, external: ExternalLink, addCard: BookmarkPlus, search: Search,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20, className = '', strokeWidth = 2.25, title }: { name: string; size?: number | string; className?: string; strokeWidth?: number; title?: string }) {
  const Cmp: LucideIcon = (ICONS as Record<string, LucideIcon>)[name] ?? CircleHelp;
  return <Cmp size={size} strokeWidth={strokeWidth} className={`inline-block shrink-0 ${className}`} aria-hidden={title ? undefined : true} aria-label={title} />;
}

/** Icon followed by text, vertically aligned. */
export function IconText({ name, children, size = 18, className = '' }: { name: string; children?: React.ReactNode; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Icon name={name} size={size} />
      {children}
    </span>
  );
}
