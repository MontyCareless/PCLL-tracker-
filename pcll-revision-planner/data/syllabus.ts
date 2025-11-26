import { DaySchedule, Subject, Status } from '../types';

export const initialSchedule: DaySchedule[] = [
  {
    dayId: 1,
    dateLabel: "Day 1: CCP Core & M&A",
    tasks: [
      {
        id: 'd1-t1',
        subject: Subject.CCP,
        topic: "Business Forms & Directors' Duties",
        details: ["Partnership vs Company", "Fiduciary Duties", "s.465 Care, Skill & Diligence", "Key Cases: Regal Hastings, Cook v Deeks"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd1-t2',
        subject: Subject.CCP,
        topic: "Shareholders' Agreements",
        details: ["Tag/Drag Along", "ROFO/ROFR", "Pre-emptive rights", "Deadlock (Russian Roulette)"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd1-t3',
        subject: Subject.CCP,
        topic: "M&A Process & Key Docs",
        details: ["Steps from LOI to Closing", "Confidentiality Agreements", "Exclusivity"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd1-t4',
        subject: Subject.CCP,
        topic: "Due Diligence",
        details: ["DD Issues Table", "Price Adjustment", "Indemnity", "Holdback", "Closing Conditions"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd1-t5',
        subject: Subject.ProfConduct,
        topic: "Principles Overview",
        details: ["Duties to Court", "Duties to Client", "Conflict of Interest", "Confidentiality"],
        estimatedMinutes: 60,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  },
  {
    dayId: 2,
    dateLabel: "Day 2: Civil Litigation (Early Stage)",
    tasks: [
      {
        id: 'd2-t1',
        subject: Subject.CivLit,
        topic: "Commencement to Defence",
        details: ["Writ vs Originating Summons", "Service (In/Out of Jurisdiction)", "AOS & Default Judgment"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd2-t2',
        subject: Subject.CivLit,
        topic: "Pleadings",
        details: ["Statement of Claim", "Defence", "Counterclaim", "Reply"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd2-t3',
        subject: Subject.CivLit,
        topic: "Interlocutory Applications",
        details: ["Discovery & Inspection", "Summary Judgment (O.14)", "Striking Out (O.18 r.19)", "Amendment"],
        estimatedMinutes: 150,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd2-t4',
        subject: Subject.CivLit,
        topic: "Settlement",
        details: ["Sanctioned Offers", "Sanctioned Payments", "Calderbank Offers"],
        estimatedMinutes: 60,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd2-t5',
        subject: Subject.Conveyancing,
        topic: "Pre-Contract Prep",
        details: ["Binding Provisional Agreement", "Identify parties", "System of conveyancing in HK"],
        estimatedMinutes: 60,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  },
  {
    dayId: 3,
    dateLabel: "Day 3: CCP (Finance/IPO) & Insolvency",
    tasks: [
      {
        id: 'd3-t1',
        subject: Subject.CCP,
        topic: "SPA Deep Dive",
        details: ["Warranties vs Representations", "Indemnities vs Covenants", "Conditions Precedent"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd3-t2',
        subject: Subject.CCP,
        topic: "Loan Agreements",
        details: ["Events of Default", "Negative Pledge", "Cross-Default", "Security"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd3-t3',
        subject: Subject.CCP,
        topic: "IPO & Listing",
        details: ["Sponsors & Underwriters", "Prospectus Liabilities (s.40 CWUMPO)", "Profit Test"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd3-t4',
        subject: Subject.CCP,
        topic: "Insolvency",
        details: ["Compulsory vs Voluntary Winding Up", "Unfair Preference", "Transaction at Undervalue", "Floating Charges"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd3-t5',
        subject: Subject.ProfConduct,
        topic: "Confidentiality Deep Dive",
        details: ["Exceptions to confidentiality", "Privilege (LPP)"],
        estimatedMinutes: 60,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  },
  {
    dayId: 4,
    dateLabel: "Day 4: Civ Lit (Trial/Costs) & Review",
    tasks: [
      {
        id: 'd4-t1',
        subject: Subject.CivLit,
        topic: "Trial Process",
        details: ["Setting Down", "Witness Statements", "Expert Evidence", "Examination in Chief/Cross-Ex"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd4-t2',
        subject: Subject.CivLit,
        topic: "Costs",
        details: ["Taxation", "Party/Party vs Common Fund vs Indemnity", "Wasted Costs Orders"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd4-t3',
        subject: Subject.CivLit,
        topic: "Appeals & Enforcement",
        details: ["Routes of Appeal", "Leave to Appeal", "Garnishee", "Charging Orders", "Writ of Fieri Facias"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd4-t4',
        subject: Subject.General,
        topic: "Mixed Practice Question",
        details: ["Timed Civil Litigation Question", "Review weak areas from Days 1-3"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  },
  {
    dayId: 5,
    dateLabel: "Day 5: Conveyancing Title",
    tasks: [
      {
        id: 'd5-t1',
        subject: Subject.Conveyancing,
        topic: "Proof of Title",
        details: ["Ultimate Root", "Intermediate Root (15 years)", "CPO s.13", "Missing Title Deeds (Stat Dec)"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd5-t2',
        subject: Subject.Conveyancing,
        topic: "Requisitions on Title",
        details: ["Time limits", "Vendor's duty to answer", "Defective Title vs Blemishes"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd5-t3',
        subject: Subject.Conveyancing,
        topic: "Government Grant & DMC",
        details: ["Term of Years", "User Restrictions", "Breach of DMC", "Common Parts"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd5-t4',
        subject: Subject.Conveyancing,
        topic: "Execution of Documents",
        details: ["Power of Attorney (s.13(4A) CPO)", "Sealing by Corporations", "Notice of Severance (Joint Tenancy)"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  },
  {
    dayId: 6,
    dateLabel: "Day 6: Conveyancing Issues & Prof Conduct",
    tasks: [
      {
        id: 'd6-t1',
        subject: Subject.Conveyancing,
        topic: "Encumbrances",
        details: ["Building Orders (s.24, s.26 BO)", "Illegal Structures", "Mortgages (Form 4/5)", "Lis Pendens"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd6-t2',
        subject: Subject.Conveyancing,
        topic: "Completion",
        details: ["Time is of essence", "Undertakings", "Split Cheques", "Post-completion (Registration/Stamping)"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd6-t3',
        subject: Subject.ProfConduct,
        topic: "Conflict of Interest",
        details: ["Own Interest Conflict", "Client Conflict", "Chinese Walls", "Solicitor acting for V & P"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd6-t4',
        subject: Subject.ProfConduct,
        topic: "Accounts & Fees",
        details: ["Solicitors' Accounts Rules", "Client Money", "Touting", "Referral Fees"],
        estimatedMinutes: 90,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  },
  {
    dayId: 7,
    dateLabel: "Day 7: Final Push",
    tasks: [
      {
        id: 'd7-t1',
        subject: Subject.ProfConduct,
        topic: "Bar & Criminal Advocacy",
        details: ["Cab Rank Rule", "Duties of Prosecutor", "Duties of Defence Counsel", "Plea in Mitigation"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd7-t2',
        subject: Subject.General,
        topic: "Mock Exam: Conveyancing",
        details: ["Drafting Requisitions", "Handling Title Defects"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd7-t3',
        subject: Subject.General,
        topic: "Mock Exam: CCP/CivLit",
        details: ["Problem Question Analysis", "Drafting Advice"],
        estimatedMinutes: 120,
        actualMinutes: 0,
        status: Status.Pending
      },
      {
        id: 'd7-t4',
        subject: Subject.General,
        topic: "Final Review",
        details: ["Review 'Killer' topics", "Organize Exam Bundle"],
        estimatedMinutes: 60,
        actualMinutes: 0,
        status: Status.Pending
      }
    ]
  }
];
