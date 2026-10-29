import { UserProfile, BirthProfile, SavedReport, FengShuiProject, AudioBookmark, LoginSession, PlanId, Gender, CalendarType } from '../types';
import { INITIAL_USER } from './mockDatabase';

const STORAGE_KEY = 'tamviet_user_profile_v1';

class UserService {
  private user: UserProfile;
  private listeners: ((user: UserProfile) => void)[] = [];

  constructor() {
    this.user = this.loadFromStorage();
  }

  private loadFromStorage(): UserProfile {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Lỗi phân giải hồ sơ người dùng:', e);
        }
      }
    }

    // Default enhanced user with initial multi-profiles
    return {
      ...INITIAL_USER,
      avatarUrl: 'https://picsum.photos/id/1005/120/120',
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
      ]
    };
  }

  private saveToStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.user));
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

  // ==================== AUTHENTICATION ====================
  public loginWithEmail(email: string, name?: string) {
    this.user.email = email;
    if (name) this.user.name = name;
    this.user.isLoggedIn = true;
    this.saveToStorage();
  }

  public loginWithGoogle() {
    this.user.name = 'Nguyễn Văn An (Google)';
    this.user.email = 'nguyenvanan.google@gmail.com';
    this.user.isLoggedIn = true;
    this.saveToStorage();
  }

  public logout() {
    this.user.isLoggedIn = false;
    this.saveToStorage();
  }

  public logoutAllDevices() {
    this.user.sessions = this.user.sessions.filter(s => s.isCurrent);
    this.saveToStorage();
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
    this.saveToStorage();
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

    this.saveToStorage();
  }

  public deleteBirthProfile(id: string) {
    this.user.birthProfiles = this.user.birthProfiles.filter(bp => bp.id !== id);
    if (this.user.birthProfiles.length > 0 && !this.user.birthProfiles.some(bp => bp.isDefault)) {
      this.user.birthProfiles[0].isDefault = true;
    }
    this.saveToStorage();
  }

  public setDefaultBirthProfile(id: string) {
    this.user.birthProfiles.forEach(bp => {
      bp.isDefault = (bp.id === id);
    });
    this.saveToStorage();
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
    this.saveToStorage();
    return newReport;
  }

  public deleteSavedReport(id: string) {
    this.user.savedReports = this.user.savedReports.filter(r => r.id !== id);
    this.saveToStorage();
  }

  // ==================== DỰ ÁN PHONG THỦY ====================
  public saveFengShuiProject(project: Omit<FengShuiProject, 'id' | 'createdAt'>) {
    const newProj: FengShuiProject = {
      ...project,
      id: 'fs-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.user.fengShuiProjects.unshift(newProj);
    this.saveToStorage();
    return newProj;
  }

  public deleteFengShuiProject(id: string) {
    this.user.fengShuiProjects = this.user.fengShuiProjects.filter(p => p.id !== id);
    this.saveToStorage();
  }

  // ==================== CÀI ĐẶT & SỞ THÍCH ====================
  public updatePreferences(prefs: Partial<UserProfile['preferences']>) {
    this.user.preferences = { ...this.user.preferences, ...prefs };
    this.saveToStorage();
  }

  public updateUserInfo(name: string, email: string) {
    this.user.name = name;
    this.user.email = email;
    this.saveToStorage();
  }
}

export const userService = new UserService();
