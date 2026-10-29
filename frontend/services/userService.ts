import { 
  UserProfile, BirthProfile, SavedReport, FengShuiProject, 
  AudioBookmark, LoginSession, PlanId, Gender, CalendarType, PaymentTransaction 
} from '../types';
import { INITIAL_USER } from './mockDatabase';

const STORAGE_USERS_DB_KEY = 'tamviet_users_database_v1';
const STORAGE_CURRENT_USER_ID_KEY = 'tamviet_current_user_id';

interface StoredAccount {
  id: string;
  email: string;
  passwordHash: string;
  profile: UserProfile;
}

class UserService {
  private user: UserProfile;
  private listeners: ((user: UserProfile) => void)[] = [];

  constructor() {
    this.user = this.initDatabaseAndLoad();
  }

  private initDatabaseAndLoad(): UserProfile {
    if (typeof window === 'undefined') {
      return this.createDefaultProfile('USER_8888', 'Nguyễn Văn An', 'nguyenvanan.tamviet@gmail.com');
    }

    let db: Record<string, StoredAccount> = {};
    const rawDb = localStorage.getItem(STORAGE_USERS_DB_KEY);
    if (rawDb) {
      try {
        db = JSON.parse(rawDb);
      } catch (e) {
        console.error('Lỗi đọc cơ sở dữ liệu người dùng:', e);
      }
    }

    let currentUserId = localStorage.getItem(STORAGE_CURRENT_USER_ID_KEY);

    // Khởi tạo tài khoản mặc định nếu chưa tồn tại
    if (!db['USER_8888']) {
      const defaultProfile = this.createDefaultProfile('USER_8888', 'Nguyễn Văn An', 'nguyenvanan.tamviet@gmail.com');
      db['USER_8888'] = {
        id: 'USER_8888',
        email: 'nguyenvanan.tamviet@gmail.com',
        passwordHash: 'b64_mock_hash_tamviet2025',
        profile: defaultProfile
      };
      localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify(db));
    }

    if (!currentUserId || !db[currentUserId]) {
      currentUserId = 'USER_8888';
      localStorage.setItem(STORAGE_CURRENT_USER_ID_KEY, currentUserId);
    }

    return db[currentUserId].profile;
  }

  private createDefaultProfile(id: string, name: string, email: string): UserProfile {
    return {
      id,
      name,
      email,
      avatarUrl: 'https://picsum.photos/id/1005/120/120',
      role: 'user',
      planId: PlanId.VIP_PRO,
      billingCycle: 'yearly',
      planExpiresAt: '2026-03-31',
      isLoggedIn: true,
      birthProfiles: [
        {
          id: 'bp-self',
          name: 'Nguyễn Văn An',
          relation: 'Bản thân',
          gender: Gender.MALE,
          calendarType: CalendarType.SOLAR,
          birthYear: 1996,
          birthMonth: 8,
          birthDay: 18,
          birthHour: 'Thìn (07:00 - 08:59)',
          birthPlace: 'Hà Nội',
          timeZone: 'GMT+7',
          isDefault: true,
          createdAt: '2025-01-10'
        },
        {
          id: 'bp-spouse',
          name: 'Đỗ Thùy Trang',
          relation: 'Vợ/Chồng',
          gender: Gender.FEMALE,
          calendarType: CalendarType.SOLAR,
          birthYear: 1998,
          birthMonth: 11,
          birthDay: 24,
          birthHour: 'Mão (05:00 - 06:59)',
          birthPlace: 'Hưng Yên',
          timeZone: 'GMT+7',
          isDefault: false,
          createdAt: '2025-01-15'
        },
        {
          id: 'bp-child',
          name: 'Nguyễn Khang Thịnh',
          relation: 'Con',
          gender: Gender.MALE,
          calendarType: CalendarType.SOLAR,
          birthYear: 2023,
          birthMonth: 4,
          birthDay: 12,
          birthHour: 'Tỵ (09:00 - 10:59)',
          birthPlace: 'Hà Nội',
          timeZone: 'GMT+7',
          isDefault: false,
          createdAt: '2025-02-01'
        }
      ],
      preferences: {
        favoriteVoice: 'Bắc Bộ',
        speechRate: 1.0,
        notifyMemorialDays: true,
        notifySocioCultural: true,
        autoFillBirthData: true
      },
      savedReports: [
        {
          id: 'rep-tv-1',
          type: 'TUVI',
          title: 'Lá Số Tử Vi – Nguyễn Văn An (Bản Mệnh)',
          profileId: 'bp-self',
          profileName: 'Nguyễn Văn An',
          summary: 'Bản mệnh Lư Trung Hỏa, Thủy Nhị Cục. Cung Mệnh hội chính tinh đắc địa, Quan Lộc quang hanh, hậu vận đại phú.',
          createdAt: '2025-03-01',
          algorithmVersion: 'TV-ALGO-2025.2 (Hi Di Trần Đoàn)',
          data: null
        },
        {
          id: 'rep-bt-1',
          type: 'BATTU',
          title: 'Bát Tự Tứ Trụ – Nguyễn Văn An',
          profileId: 'bp-self',
          profileName: 'Nguyễn Văn An',
          summary: 'Nhật chủ Bính Hỏa thân vượng, lấy Kim (Tài Tinh) và Thủy (Quan Sát) làm Dụng thần điều hầu sinh khí.',
          createdAt: '2025-03-05',
          algorithmVersion: 'BT-ZIPING-2025',
          data: null
        }
      ],
      fengShuiProjects: [
        {
          id: 'fs-proj-1',
          title: 'Phòng Làm Việc Tại Gia',
          spaceType: 'Bàn làm việc',
          direction: 'Hướng Nam',
          birthYear: '1996 (Bính Tý)',
          notes: 'Muốn tăng cường sinh khí và sự tập trung cao độ khi nghiên cứu',
          imageUrl: 'https://picsum.photos/id/1068/800/600',
          observation: 'Bàn làm việc hướng sáng tốt, tuy nhiên gầm bàn còn vật dụng chưa ngăn nắp.',
          interpretation: 'Thế tọa Huyền Vũ phía sau có tường vững chãi, nạp vượng khí chu toàn.',
          improvements: [
            'Bố trí chậu cây Kim Ngân tại góc sinh khí bàn làm việc',
            'Giữ gầm bàn thông thoáng để kích hoạt luồng di chuyển của khí'
          ],
          actionItems: ['Dọn sạch kệ sách trong chiều nay'],
          createdAt: '2025-03-12'
        }
      ],
      favoritePrayers: ['vk-1', 'vk-3'],
      audioBookmarks: [
        {
          id: 'ab-1',
          itemId: 'vk-1',
          itemTitle: 'Văn Khấn Mùng Một và Ngày Rằm Hàng Tháng',
          itemCategory: 'Gia Tiên & Thần Linh',
          currentPositionSec: 45,
          totalDurationSec: 180,
          lastListenedAt: '2025-03-17 19:30'
        }
      ],
      sessions: [
        {
          id: 'sess-1',
          deviceName: 'Apple MacBook Pro 14"',
          browser: 'Chrome 134',
          ipAddress: '118.70.124.89 (Hà Nội)',
          lastActive: 'Vừa xong',
          isCurrent: true
        },
        {
          id: 'sess-2',
          deviceName: 'Apple iPhone 15 Pro',
          browser: 'Safari Mobile',
          ipAddress: '14.162.145.22 (Hà Nội)',
          lastActive: 'Hôm qua lúc 21:15',
          isCurrent: false
        }
      ],
      paymentHistory: [
        {
          id: 'inv-8821',
          planName: 'VIP Nâng Cao (Gói 1 Năm)',
          billingCycle: 'yearly',
          amount: 954000,
          paymentMethod: 'VietQR Chuyển Khoản',
          status: 'SUCCESS',
          transactionDate: '2025-02-15',
          invoiceCode: 'TV-INV-2025-8821'
        }
      ],
      usage: {
        astrologyReports: 3,
        maxAstrologyReports: 8,
        fengShuiAnalyses: 1,
        maxFengShuiAnalyses: 4,
        detailedQuestions: 12,
        maxDetailedQuestions: 40,
        audioMinutes: 18,
        maxAudioMinutes: 60
      }
    };
  }

  private saveToDatabase() {
    if (typeof window !== 'undefined') {
      const rawDb = localStorage.getItem(STORAGE_USERS_DB_KEY);
      const db: Record<string, StoredAccount> = rawDb ? JSON.parse(rawDb) : {};
      if (db[this.user.id]) {
        db[this.user.id].profile = { ...this.user };
        db[this.user.id].email = this.user.email;
      } else {
        db[this.user.id] = {
          id: this.user.id,
          email: this.user.email,
          passwordHash: 'b64_mock_hash_' + Date.now(),
          profile: { ...this.user }
        };
      }
      localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify(db));
      localStorage.setItem(STORAGE_CURRENT_USER_ID_KEY, this.user.id);
    }
    this.notify();
  }

  public subscribe(listener: (user: UserProfile) => void) {
    this.listeners.push(listener);
    listener(this.user);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l({ ...this.user }));
  }

  public getUser(): UserProfile {
    return { ...this.user };
  }

  // ==================== AUTHENTICATION & MULTI-USER ====================
  public loginWithEmail(email: string, name?: string): { success: boolean; message?: string } {
    if (typeof window === 'undefined') return { success: true };

    const rawDb = localStorage.getItem(STORAGE_USERS_DB_KEY);
    const db: Record<string, StoredAccount> = rawDb ? JSON.parse(rawDb) : {};

    // Tìm tài khoản theo email
    const existingEntry = Object.values(db).find(acc => acc.email.toLowerCase() === email.toLowerCase());

    if (existingEntry) {
      this.user = { ...existingEntry.profile, isLoggedIn: true };
    } else {
      // Tạo mới tài khoản và hồ sơ cô lập
      const newUserId = 'USER_' + Date.now().toString().slice(-6);
      this.user = this.createDefaultProfile(newUserId, name || email.split('@')[0], email);
      this.user.isLoggedIn = true;
      db[newUserId] = {
        id: newUserId,
        email,
        passwordHash: 'b64_hash_' + Date.now(),
        profile: this.user
      };
      localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify(db));
    }

    localStorage.setItem(STORAGE_CURRENT_USER_ID_KEY, this.user.id);
    this.notify();
    return { success: true };
  }

  public loginWithGoogle(): { success: boolean } {
    return this.loginWithEmail('nguyenvanan.google@gmail.com', 'Nguyễn Văn An (Google)');
  }

  public logout() {
    this.user.isLoggedIn = false;
    this.saveToDatabase();
  }

  public logoutAllDevices() {
    this.user.sessions = this.user.sessions.filter(s => s.isCurrent);
    this.saveToDatabase();
  }

  // ==================== HỒ SƠ SINH GIA ĐÌNH ====================
  public addBirthProfile(profile: Omit<BirthProfile, 'id' | 'createdAt'>) {
    const newId = 'bp-' + Date.now();
    const newProfile: BirthProfile = {
      ...profile,
      id: newId,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (newProfile.isDefault) {
      this.user.birthProfiles.forEach(bp => bp.isDefault = false);
    }

    this.user.birthProfiles.push(newProfile);
    this.saveToDatabase();
    return newProfile;
  }

  public updateBirthProfile(id: string, updates: Partial<BirthProfile>) {
    if (updates.isDefault) {
      this.user.birthProfiles.forEach(bp => bp.isDefault = false);
    }

    this.user.birthProfiles = this.user.birthProfiles.map(bp => {
      if (bp.id === id) {
        return { ...bp, ...updates };
      }
      return bp;
    });

    this.saveToDatabase();
  }

  public deleteBirthProfile(id: string) {
    this.user.birthProfiles = this.user.birthProfiles.filter(bp => bp.id !== id);
    if (this.user.birthProfiles.length > 0 && !this.user.birthProfiles.some(bp => bp.isDefault)) {
      this.user.birthProfiles[0].isDefault = true;
    }
    this.saveToDatabase();
  }

  public setDefaultBirthProfile(id: string) {
    this.user.birthProfiles.forEach(bp => {
      bp.isDefault = (bp.id === id);
    });
    this.saveToDatabase();
  }

  public getDefaultBirthProfile(): BirthProfile | undefined {
    return this.user.birthProfiles.find(bp => bp.isDefault) || this.user.birthProfiles[0];
  }

  // ==================== BÁO CÁO ĐÃ LƯU ====================
  public saveReport(report: Omit<SavedReport, 'id' | 'createdAt'>) {
    const newReport: SavedReport = {
      ...report,
      id: 'rep-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.user.savedReports.unshift(newReport);
    this.saveToDatabase();
    return newReport;
  }

  public deleteSavedReport(id: string) {
    this.user.savedReports = this.user.savedReports.filter(r => r.id !== id);
    this.saveToDatabase();
  }

  // ==================== DỰ ÁN PHONG THỦY ====================
  public saveFengShuiProject(project: Omit<FengShuiProject, 'id' | 'createdAt'>) {
    const newProj: FengShuiProject = {
      ...project,
      id: 'fs-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.user.fengShuiProjects.unshift(newProj);
    this.saveToDatabase();
    return newProj;
  }

  public deleteFengShuiProject(id: string) {
    this.user.fengShuiProjects = this.user.fengShuiProjects.filter(p => p.id !== id);
    this.saveToDatabase();
  }

  // ==================== CÀI ĐẶT & SỞ THÍCH ====================
  public updatePreferences(prefs: Partial<UserProfile['preferences']>) {
    this.user.preferences = { ...this.user.preferences, ...prefs };
    this.saveToDatabase();
  }

  public updateUserInfo(name: string, email: string) {
    this.user.name = name;
    this.user.email = email;
    this.saveToDatabase();
  }

  // ==================== QUYỀN RIÊNG TƯ & XUẤT/XÓA DỮ LIỆU ====================
  public exportUserDataJson(): string {
    return JSON.stringify(this.user, null, 2);
  }

  public deleteAccountAndData(): void {
    if (typeof window !== 'undefined') {
      const rawDb = localStorage.getItem(STORAGE_USERS_DB_KEY);
      if (rawDb) {
        const db: Record<string, StoredAccount> = JSON.parse(rawDb);
        delete db[this.user.id];
        localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify(db));
      }
      localStorage.removeItem(STORAGE_CURRENT_USER_ID_KEY);
    }
    this.user = this.createDefaultProfile('GUEST_' + Date.now(), 'Khách Vãng Lai', 'guest@tamviet.vn');
    this.user.isLoggedIn = false;
    this.notify();
  }
}

export const userService = new UserService();
