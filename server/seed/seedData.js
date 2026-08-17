const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('../config/db');
const User = require('../models/User');
const PlayerProfile = require('../models/PlayerProfile');
const CoachProfile = require('../models/CoachProfile');
const ScoutProfile = require('../models/ScoutProfile');
const TeamProfile = require('../models/TeamProfile');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const Connection = require('../models/Connection');
const Message = require('../models/Message');
const Opportunity = require('../models/Opportunity');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const Report = require('../models/Report');

const seedAllData = async () => {
  try {
    await connectDB();

    console.log('🧹 Clearing existing database collections...');
    await Promise.all([
      User.deleteMany({}),
      PlayerProfile.deleteMany({}),
      CoachProfile.deleteMany({}),
      ScoutProfile.deleteMany({}),
      TeamProfile.deleteMany({}),
      Post.deleteMany({}),
      Comment.deleteMany({}),
      Connection.deleteMany({}),
      Message.deleteMany({}),
      Opportunity.deleteMany({}),
      Application.deleteMany({}),
      Notification.deleteMany({}),
      Report.deleteMany({}),
    ]);

    console.log('🌱 Creating Users and Role Profiles...');

    // 1. ADMIN USER
    const adminUser = await User.create({
      name: 'AthleteX Platform Administrator',
      email: 'admin@athletex.demo',
      password: 'Admin@123',
      role: 'admin',
      location: 'London, UK',
      isVerified: true,
      headline: 'AthleteX Chief Compliance & Platform Overseer',
      bio: 'Managing talent ecosystems, verifying sports credentials, and maintaining platform excellence.',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    });

    // 2. COACHES
    const coachDemo = await User.create({
      name: 'Coach Roberto Mancini',
      email: 'coach@athletex.demo',
      password: 'Demo@123',
      role: 'coach',
      location: 'Milan / London',
      isVerified: true,
      headline: 'UEFA Pro Tactical Head Coach | Ex-Serie A & Premier Academy',
      bio: 'Over 15 years developing modern playmakers and disciplined tactical formations.',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    });
    await CoachProfile.create({
      userId: coachDemo._id,
      experience: 15,
      specialization: 'Tactical Head Coach',
      currentTeam: 'Metro City FC Senior Squad',
      philosophy: 'Aggressive ball-retention with synchronized transitions and high positional IQ.',
      preferredFormation: '4-3-3',
      certifications: [
        { title: 'UEFA Pro License', issuer: 'UEFA Technical Directorate', year: '2016' },
        { title: 'Elite Youth Master Diploma', issuer: 'FA Coaching Academy', year: '2019' },
      ],
      achievements: [
        { tournament: 'U21 National Cup', award: 'Champions & Best Coach', year: '2023' },
        { tournament: 'European Youth League', award: 'Finalist', year: '2021' },
      ],
    });

    const coachSarah = await User.create({
      name: 'Sarah Jenkins',
      email: 'sarah.coach@athletex.demo',
      password: 'Demo@123',
      role: 'coach',
      location: 'Manchester, UK',
      isVerified: true,
      headline: 'Elite Youth Development Director | UEFA A Specialist',
      bio: 'Passionate about accelerating U18 academy players into professional tier squads.',
      profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    });
    await CoachProfile.create({
      userId: coachSarah._id,
      experience: 9,
      specialization: 'Youth Development',
      currentTeam: 'Apex Football Academy',
      philosophy: 'Fast-paced technical mastery and fearless creativity in the final third.',
      preferredFormation: '4-2-3-1',
    });

    const coachDiego = await User.create({
      name: 'Diego Fernandez',
      email: 'diego.coach@athletex.demo',
      password: 'Demo@123',
      role: 'coach',
      location: 'Madrid, Spain',
      isVerified: false,
      headline: 'High-Performance Conditioning & Attacking Strategist',
      bio: 'Specializing in peak biomechanics, athletic endurance, and clinical finishing drills.',
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    });
    await CoachProfile.create({
      userId: coachDiego._id,
      experience: 7,
      specialization: 'Fitness & Conditioning',
      currentTeam: 'Valencia Youth Athletic',
    });

    // 3. SCOUTS
    const scoutDemo = await User.create({
      name: 'Jean-Paul Dupont',
      email: 'scout@athletex.demo',
      password: 'Demo@123',
      role: 'scout',
      location: 'Paris, France',
      isVerified: true,
      headline: 'Senior European Football Scout | Top Tier Talent Sourcing',
      bio: 'Covering Ligue 1, Eredivisie, and international youth showcases for pro contracts.',
      profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    });
    await ScoutProfile.create({
      userId: scoutDemo._id,
      organization: 'International Scouting Alliance',
      experience: 12,
      specialization: 'Youth Football (U16-U21)',
      regionsCovered: ['France', 'Belgium', 'Netherlands', 'United Kingdom'],
    });

    const scoutHans = await User.create({
      name: 'Hans Richter',
      email: 'hans.scout@athletex.demo',
      password: 'Demo@123',
      role: 'scout',
      location: 'Berlin, Germany',
      isVerified: true,
      headline: 'Bundesliga Talent Consultant & Data Analyst',
      bio: 'Combining video analytics, tracking data, and live pitch scouting to uncover gems.',
      profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    });
    await ScoutProfile.create({
      userId: scoutHans._id,
      organization: 'EuroMetrics Football Group',
      experience: 8,
      specialization: 'Tactical & Data Analytics',
      regionsCovered: ['Germany', 'Austria', 'Switzerland'],
    });

    const scoutDavid = await User.create({
      name: 'David Kim',
      email: 'david.scout@athletex.demo',
      password: 'Demo@123',
      role: 'scout',
      location: 'London / Seoul',
      isVerified: false,
      headline: 'Asia-Europe Scouting Director',
      bio: 'Bridging high-potential young football talents into European academies and leagues.',
      profileImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    });
    await ScoutProfile.create({
      userId: scoutDavid._id,
      organization: 'Pacific Rim Football Representation',
      experience: 5,
      specialization: 'International Talent Discovery',
      regionsCovered: ['UK', 'South Korea', 'Japan'],
    });

    // 4. CLUBS / TEAMS
    const teamDemo = await User.create({
      name: 'Metro City FC',
      email: 'team@athletex.demo',
      password: 'Demo@123',
      role: 'team',
      location: 'London, UK',
      isVerified: true,
      headline: 'Official Recruitment & Academy Portal | National League Contender',
      bio: 'Historic football club running state-of-the-art academy trials and professional development.',
      profileImage: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=300&q=80',
    });
    await TeamProfile.create({
      userId: teamDemo._id,
      teamName: 'Metro City FC',
      logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=300&q=80',
      stadium: 'Metro City Arena (Capacity 22,000)',
      location: 'London, UK',
      league: 'National Football Conference & Youth Premier',
      description: 'Modern club focusing on high-tempo football, data-informed recruitment, and world-class training facilities.',
      squadSize: 28,
      contactEmail: 'trials@metrocityfc.demo',
      contactPhone: '+44 20 7946 0192',
      website: 'https://metrocityfc.demo',
    });

    const teamApex = await User.create({
      name: 'Apex Football Academy',
      email: 'apex@athletex.demo',
      password: 'Demo@123',
      role: 'team',
      location: 'Manchester, UK',
      isVerified: true,
      headline: 'Premier Category 1 Youth Training Academy',
      bio: 'Producing over 40 professional graduates signed to top flight clubs across Europe.',
      profileImage: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=300&q=80',
    });
    await TeamProfile.create({
      userId: teamApex._id,
      teamName: 'Apex Football Academy',
      stadium: 'Apex High Performance Center',
      location: 'Manchester, UK',
      league: 'National Academy Elite League',
      squadSize: 34,
      contactEmail: 'admissions@apexacademy.demo',
    });

    const teamValencia = await User.create({
      name: 'Valencia Youth Athletic',
      email: 'valencia@athletex.demo',
      password: 'Demo@123',
      role: 'team',
      location: 'Valencia, Spain',
      isVerified: true,
      headline: 'Spanish Youth Development Organization',
      bio: 'Focused on Spanish football methodology, positional play, and technique.',
      profileImage: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=300&q=80',
    });
    await TeamProfile.create({
      userId: teamValencia._id,
      teamName: 'Valencia Youth Athletic',
      location: 'Valencia, Spain',
      league: 'División de Honor Juvenil',
      squadSize: 22,
    });

    // 5. PLAYERS (10 Detailed Players)
    // Player 1: Marcus Silva (Demo Player)
    const playerDemo = await User.create({
      name: 'Marcus Silva',
      email: 'player@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'London, UK',
      isVerified: true,
      headline: 'Dynamic Playmaker | Central & Attacking Midfielder | Looking for U23 Pro Trial',
      bio: 'Visionary box-to-box midfielder with exceptional passing range, high work rate, and dead-ball accuracy.',
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    });
    const profileMarcus = await PlayerProfile.create({
      userId: playerDemo._id,
      position: 'Attacking Midfielder',
      secondaryPosition: 'Central Midfielder',
      age: 21,
      height: 182,
      weight: 76,
      preferredFoot: 'Both',
      currentTeam: 'Free Agent (Ex-Apex Academy)',
      experience: 5,
      jerseyNumber: 10,
      playingStyle: 'Creative maestro, quick on the half-turn with sharp through-balls and long-range shooting.',
      preferredFormation: '4-3-3',
      skills: {
        dribbling: 88,
        passing: 92,
        shooting: 84,
        ballControl: 90,
        speed: 82,
        stamina: 87,
        tackling: 65,
        crossing: 85,
        heading: 70,
        positioning: 89,
      },
      statistics: {
        matchesPlayed: 38,
        goals: 16,
        assists: 22,
        cleanSheets: 0,
        minutesPlayed: 3240,
        yellowCards: 2,
        redCards: 0,
      },
      achievements: [
        { tournament: 'National Youth Cup 2024', award: 'Player of the Tournament & Top Assister', year: '2024', description: 'Led midfield with 8 assists and 4 goals in 6 matches.' },
        { tournament: 'London U21 Regional League', award: 'Midfielder of the Season', year: '2023', description: 'Averaged 2.4 key chances created per 90 mins.' },
      ],
      education: [
        { institution: 'London Sports Institute', degree: 'BSc Sports Science (Enrolled)', year: '2022-2025' },
      ],
      videos: [
        { title: 'Marcus Silva — 2024 Ultimate Skills, Assists & Goals Reel', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', type: 'highlights' },
        { title: 'Tactical Match Breakdown vs Manchester U21', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', type: 'match' },
      ],
      certificates: [
        { title: 'FA Level 2 Talent Certification', issuer: 'The Football Association', year: '2023', fileUrl: '#' },
      ],
      socialLinks: {
        instagram: 'https://instagram.com/marcussilva10',
        youtube: 'https://youtube.com/@marcussilvafootball',
        linkedin: 'https://linkedin.com/in/marcussilva-athlete',
      },
      performanceScore: 89,
      profileCompletion: 95,
    });

    // Player 2: Mateo Rossi (Striker)
    const pMateo = await User.create({
      name: 'Mateo Rossi',
      email: 'mateo.rossi@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'Milan, Italy',
      isVerified: true,
      headline: 'Clinical Striker & Target Forward | 24 Goals Last Season',
      bio: 'Aggressive penalty-box finisher, aerial dominance, and sharp movement off the shoulder.',
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pMateo._id,
      position: 'Striker',
      secondaryPosition: 'Forward',
      age: 20,
      height: 188,
      weight: 82,
      preferredFoot: 'Right',
      currentTeam: 'Milan Regional Youth',
      experience: 4,
      jerseyNumber: 9,
      skills: { dribbling: 82, passing: 74, shooting: 93, ballControl: 84, speed: 86, stamina: 80, tackling: 45, crossing: 68, heading: 91, positioning: 94 },
      statistics: { matchesPlayed: 30, goals: 24, assists: 6, cleanSheets: 0, minutesPlayed: 2580, yellowCards: 4, redCards: 1 },
      performanceScore: 88,
    });

    // Player 3: Lucas Hernandez (Center Back)
    const pLucas = await User.create({
      name: 'Lucas Hernandez',
      email: 'lucas.cb@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'Madrid, Spain',
      isVerified: true,
      headline: 'Commanding Center Back | Ball-Playing Defender & Tactical Leader',
      bio: 'Calm under pressure, supreme aerial win rate, and vocal defensive organizer.',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pLucas._id,
      position: 'Center Back',
      secondaryPosition: 'Defensive Midfielder',
      age: 22,
      height: 191,
      weight: 85,
      preferredFoot: 'Right',
      currentTeam: 'Castilla Athletic',
      experience: 6,
      jerseyNumber: 4,
      skills: { dribbling: 66, passing: 82, shooting: 55, ballControl: 76, speed: 78, stamina: 85, tackling: 92, crossing: 60, heading: 94, positioning: 90 },
      statistics: { matchesPlayed: 34, goals: 4, assists: 2, cleanSheets: 14, minutesPlayed: 3060, yellowCards: 5, redCards: 0 },
      performanceScore: 86,
    });

    // Player 4: Karim Al-Mansoor (Winger)
    const pKarim = await User.create({
      name: 'Karim Al-Mansoor',
      email: 'karim.winger@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'London / Dubai',
      isVerified: false,
      headline: 'Explosive Right Winger | Lightning Pace 94 | 1v1 Dribble Master',
      bio: 'Inverted winger who cuts inside with lethal pace and rapid change of direction.',
      profileImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pKarim._id,
      position: 'Right Winger',
      secondaryPosition: 'Left Winger',
      age: 19,
      height: 177,
      weight: 71,
      preferredFoot: 'Left',
      currentTeam: 'Free Agent',
      experience: 3,
      jerseyNumber: 7,
      skills: { dribbling: 94, passing: 80, shooting: 82, ballControl: 91, speed: 95, stamina: 82, tackling: 40, crossing: 84, heading: 60, positioning: 83 },
      statistics: { matchesPlayed: 26, goals: 11, assists: 13, cleanSheets: 0, minutesPlayed: 2150, yellowCards: 1, redCards: 0 },
      performanceScore: 87,
    });

    // Player 5: Liam O'Connor (Goalkeeper)
    const pLiam = await User.create({
      name: "Liam O'Connor",
      email: 'liam.gk@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'Manchester, UK',
      isVerified: true,
      headline: 'Sweeper Keeper | 18 Clean Sheets | Distribution Specialist',
      bio: 'Modern goalkeeper with cat-like reflexes and excellent two-footed distribution under high press.',
      profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pLiam._id,
      position: 'Goalkeeper',
      secondaryPosition: 'Goalkeeper',
      age: 23,
      height: 194,
      weight: 88,
      preferredFoot: 'Both',
      currentTeam: 'Northwest Athletic',
      experience: 7,
      jerseyNumber: 1,
      skills: { dribbling: 50, passing: 86, shooting: 30, ballControl: 78, speed: 72, stamina: 80, tackling: 60, crossing: 40, heading: 65, positioning: 92 },
      statistics: { matchesPlayed: 36, goals: 0, assists: 1, cleanSheets: 18, minutesPlayed: 3240, yellowCards: 1, redCards: 0 },
      performanceScore: 89,
    });

    // Player 6: David Becker (Defensive Midfielder)
    const pDavid = await User.create({
      name: 'David Becker',
      email: 'david.cdm@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'Munich, Germany',
      isVerified: true,
      headline: 'Tenacious Defensive Midfielder (CDM) | Interception Specialist',
      bio: 'Midfield anchor who breaks up opposition play and initiates rapid transitions with surgical precision.',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pDavid._id,
      position: 'Defensive Midfielder',
      secondaryPosition: 'Central Midfielder',
      age: 22,
      height: 184,
      weight: 79,
      preferredFoot: 'Right',
      currentTeam: 'Bavaria Youth FC',
      experience: 5,
      jerseyNumber: 6,
      skills: { dribbling: 77, passing: 88, shooting: 72, ballControl: 84, speed: 79, stamina: 92, tackling: 90, crossing: 74, heading: 82, positioning: 91 },
      statistics: { matchesPlayed: 32, goals: 5, assists: 8, cleanSheets: 9, minutesPlayed: 2880, yellowCards: 6, redCards: 0 },
      performanceScore: 86,
    });

    // Player 7: Carlos Santana (Full Back)
    const pCarlos = await User.create({
      name: 'Carlos Santana',
      email: 'carlos.rb@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'Lisbon, Portugal',
      isVerified: false,
      headline: 'Modern Overlapping Right Back | Pinpoint Crossing',
      bio: 'High stamina wing-back covering the entire right flank with pinpoint crosses into the penalty box.',
      profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pCarlos._id,
      position: 'Right Back',
      secondaryPosition: 'Right Winger',
      age: 21,
      height: 179,
      weight: 74,
      preferredFoot: 'Right',
      currentTeam: 'Lisbon Academy',
      experience: 4,
      jerseyNumber: 2,
      skills: { dribbling: 81, passing: 83, shooting: 68, ballControl: 82, speed: 89, stamina: 94, tackling: 83, crossing: 88, heading: 72, positioning: 84 },
      statistics: { matchesPlayed: 28, goals: 2, assists: 11, cleanSheets: 8, minutesPlayed: 2500, yellowCards: 3, redCards: 0 },
      performanceScore: 84,
    });

    // Player 8: Alexander Lindstrom (Left Winger)
    const pAlex = await User.create({
      name: 'Alexander Lindstrom',
      email: 'alex.lw@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'Stockholm, Sweden',
      isVerified: true,
      headline: 'Direct Left Winger | Nordic U21 International',
      bio: 'Fast, physically imposing winger with direct running and dangerous low cut-backs.',
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pAlex._id,
      position: 'Left Winger',
      secondaryPosition: 'Forward',
      age: 20,
      height: 185,
      weight: 78,
      preferredFoot: 'Left',
      currentTeam: 'Nordic Youth FA',
      experience: 4,
      jerseyNumber: 11,
      skills: { dribbling: 86, passing: 80, shooting: 85, ballControl: 85, speed: 91, stamina: 86, tackling: 50, crossing: 87, heading: 78, positioning: 85 },
      statistics: { matchesPlayed: 29, goals: 12, assists: 10, cleanSheets: 0, minutesPlayed: 2420, yellowCards: 2, redCards: 0 },
      performanceScore: 85,
    });

    // Player 9: Gabriel Santos (Forward)
    const pGabriel = await User.create({
      name: 'Gabriel Santos',
      email: 'gabriel.st@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'London / Rio de Janeiro',
      isVerified: false,
      headline: 'Dynamic Forward & Dribbler | Samba Flair',
      bio: 'Electrifying attacking talent with world-class skill moves and instinctive positioning.',
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pGabriel._id,
      position: 'Striker',
      secondaryPosition: 'Left Winger',
      age: 19,
      height: 181,
      weight: 75,
      preferredFoot: 'Right',
      currentTeam: 'Free Agent',
      experience: 3,
      jerseyNumber: 17,
      skills: { dribbling: 92, passing: 78, shooting: 88, ballControl: 90, speed: 89, stamina: 81, tackling: 42, crossing: 75, heading: 80, positioning: 88 },
      statistics: { matchesPlayed: 22, goals: 15, assists: 7, cleanSheets: 0, minutesPlayed: 1800, yellowCards: 1, redCards: 0 },
      performanceScore: 86,
    });

    // Player 10: Tariq Mensah (Central Midfielder)
    const pTariq = await User.create({
      name: 'Tariq Mensah',
      email: 'tariq.cm@athletex.demo',
      password: 'Demo@123',
      role: 'player',
      location: 'London, UK',
      isVerified: true,
      headline: 'Box-to-Box Engine | 95 Stamina | Dual-Threat Midfielder',
      bio: 'Incredible motor and tackling prowess coupled with progressive vertical carrying.',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    });
    await PlayerProfile.create({
      userId: pTariq._id,
      position: 'Central Midfielder',
      secondaryPosition: 'Defensive Midfielder',
      age: 21,
      height: 183,
      weight: 77,
      preferredFoot: 'Right',
      currentTeam: 'London Youth Athletic',
      experience: 5,
      jerseyNumber: 8,
      skills: { dribbling: 83, passing: 87, shooting: 79, ballControl: 85, speed: 84, stamina: 96, tackling: 86, crossing: 78, heading: 79, positioning: 88 },
      statistics: { matchesPlayed: 35, goals: 9, assists: 14, cleanSheets: 0, minutesPlayed: 3100, yellowCards: 4, redCards: 0 },
      performanceScore: 87,
    });

    console.log('⚽ Creating Opportunities & Trials...');

    // 6. OPPORTUNITIES
    const opp1 = await Opportunity.create({
      creator: teamDemo._id,
      title: 'Elite U21 First Team Pathway & Club Trials',
      organization: 'Metro City FC',
      type: 'Club Trials',
      location: 'London, UK (Metro Training Complex)',
      description: 'Metro City FC is seeking promising central midfielders, center backs, and wingers for our U21 and reserve tier squads. Standout performers will be offered semi-pro and developmental professional contracts.',
      requirements: {
        positions: ['Central Midfielder', 'Attacking Midfielder', 'Center Back', 'Right Winger'],
        ageMin: 18,
        ageMax: 23,
        skills: ['High Tactical Awareness', 'Proven Match Experience', 'Passing Accuracy > 80%'],
        experienceYears: 2,
      },
      compensation: 'Semi-Pro Contract + Performance Bonuses + Pro Gear',
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 25), // 25 days
      startDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 35),
      slotsAvailable: 6,
      status: 'Active',
      savedBy: [playerDemo._id, pKarim._id],
      viewsCount: 142,
    });

    const opp2 = await Opportunity.create({
      creator: scoutDemo._id,
      title: 'European Talent Showcase & Direct Scouting Day',
      organization: 'International Scouting Alliance',
      type: 'Scouting Showcase',
      location: 'Paris, France (Clairefontaine Sports Center)',
      description: 'Exclusive 2-day invitational trial match for unattached and academy players looking for exposure to top European scouts from Ligue 1, Bundesliga, and Championship clubs.',
      requirements: {
        positions: ['Striker', 'Attacking Midfielder', 'Left Winger', 'Right Back'],
        ageMin: 17,
        ageMax: 22,
        skills: ['Speed', 'Technical Ability', '1v1 Dribbling'],
        experienceYears: 2,
      },
      compensation: 'Full Travel Subsidy & Direct Club Trials',
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 18),
      slotsAvailable: 12,
      status: 'Active',
      savedBy: [playerDemo._id],
      viewsCount: 289,
    });

    const opp3 = await Opportunity.create({
      creator: teamValencia._id,
      title: 'Pro Goalkeeper & Defensive Anchor Recruitment',
      organization: 'Valencia Youth Athletic',
      type: 'Club Trials',
      location: 'Valencia, Spain',
      description: 'Looking for a commanding Goalkeeper and ball-playing Center Back to join our competitive tournament squad. Spanish language basics preferred but not mandatory.',
      requirements: {
        positions: ['Goalkeeper', 'Center Back'],
        ageMin: 19,
        ageMax: 24,
        skills: ['Distribution', 'Shot Stopping', 'Aerial Dominance'],
        experienceYears: 3,
      },
      compensation: 'Accommodation + Match Stipend',
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14),
      slotsAvailable: 2,
      status: 'Active',
      viewsCount: 95,
    });

    const opp4 = await Opportunity.create({
      creator: teamApex._id,
      title: 'Next-Gen Midfield Mastery Intensive Summer Camp',
      organization: 'Apex Football Academy',
      type: 'Training Camp',
      location: 'Manchester, UK',
      description: 'Intensive 3-week tactical and physical conditioning camp with UEFA Pro coaches and live broadcast showcase matches.',
      requirements: {
        positions: ['Central Midfielder', 'Defensive Midfielder', 'Attacking Midfielder'],
        ageMin: 16,
        ageMax: 20,
        skills: ['Stamina', 'Vision', 'Passing'],
        experienceYears: 1,
      },
      compensation: 'Full Academy Scholarship (Top 3 Players)',
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 40),
      slotsAvailable: 20,
      status: 'Active',
      viewsCount: 210,
    });

    const opp5 = await Opportunity.create({
      creator: coachDemo._id,
      title: 'Tactical Assistant Coach & Performance Video Analyst',
      organization: 'Metro City FC Coaching Staff',
      type: 'Coaching Job',
      location: 'London, UK',
      description: 'We are expanding our technical team. Seeking an energetic junior coach or analyst with UEFA B license and experience in modern tag analysis software.',
      requirements: {
        positions: ['Tactical Coach', 'Analyst'],
        ageMin: 22,
        ageMax: 45,
        skills: ['UEFA B Minimum', 'Video Breakdown', 'Session Planning'],
        experienceYears: 2,
      },
      compensation: '£28,000 - £35,000 / annum + Bonus',
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      slotsAvailable: 1,
      status: 'Active',
      viewsCount: 88,
    });

    const opp6 = await Opportunity.create({
      creator: scoutHans._id,
      title: 'German Tier 3 Club Striker Scouting Callout',
      organization: 'EuroMetrics Football Group',
      type: 'Semi-Pro Trial',
      location: 'Munich / Berlin, Germany',
      description: 'Direct trial request from a Regionalliga side seeking an athletic #9 with physical presence and aerial prowess.',
      requirements: {
        positions: ['Striker', 'Forward'],
        ageMin: 19,
        ageMax: 23,
        skills: ['Finishing', 'Heading', 'Physical Strength'],
        experienceYears: 2,
      },
      compensation: 'Professional Contract Trial',
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 12),
      slotsAvailable: 3,
      status: 'Active',
      viewsCount: 340,
    });

    console.log('📝 Creating Sample Applications...');

    // 7. APPLICATIONS
    await Application.create({
      opportunity: opp1._id,
      applicant: playerDemo._id,
      position: 'Attacking Midfielder',
      experience: 5,
      message: 'I am extremely motivated to join Metro City FC. Having captained Apex Academy and recorded 16 goals and 22 assists this season, I am ready to contribute immediately with creativity and work rate.',
      highlightVideoUrl: 'https://youtube.com/watch?v=sample-marcus-reel',
      status: 'Shortlisted',
      reviewNotes: 'Exceptional tape and passing range. Invited to Stage 2 physical assessment.',
    });

    await Application.create({
      opportunity: opp2._id,
      applicant: pMateo._id,
      position: 'Striker',
      experience: 4,
      message: '24 goals scored in Milan youth tier last season. Looking for direct pro opportunities.',
      status: 'Under Review',
    });

    await Application.create({
      opportunity: opp3._id,
      applicant: pLiam._id,
      position: 'Goalkeeper',
      experience: 7,
      message: 'Recorded 18 clean sheets last season with superior sweeper keeper distribution.',
      status: 'Accepted',
      reviewNotes: 'Confirmed attendance for trial week beginning next month.',
    });

    console.log('💬 Creating Social Feed Posts & Comments...');

    // 8. SOCIAL POSTS
    const post1 = await Post.create({
      author: playerDemo._id,
      content: 'Excited to announce my 2024 season highlights reel is officially live on AthleteX! 16 goals, 22 assists, and endless memories. Huge thanks to everyone who supported my journey. Ready for the next big chapter! ⚽🔥 #AthleteX #Football #Playmaker #MidfieldMastery',
      category: 'Achievement',
      media: [
        { url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80', type: 'image' },
      ],
      likes: [coachDemo._id, scoutDemo._id, pMateo._id, pLucas._id, pTariq._id],
      commentsCount: 3,
      isPinned: true,
    });

    await Comment.create({
      post: post1._id,
      user: coachDemo._id,
      content: 'Incredible vision on that 40-yard through-ball in the finals. Keep up the high work rate, Marcus!',
    });
    await Comment.create({
      post: post1._id,
      user: scoutDemo._id,
      content: 'Very impressed with your quick decision making under pressure. Let’s connect and talk opportunities.',
    });
    await Comment.create({
      post: post1._id,
      user: pMateo._id,
      content: 'Top quality baller! That assist in the cup game was pure magic 👏',
    });

    const post2 = await Post.create({
      author: teamDemo._id,
      content: '🚨 OFFICIAL TRIALS ANNOUNCEMENT: Metro City FC is hosting open talent assessments for our U21 First Team Pathway! Check out our Opportunities tab to submit your profile and video portfolio directly to our technical coaching staff. 🏟️⚽',
      category: 'Opportunity',
      media: [
        { url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80', type: 'image' },
      ],
      likes: [playerDemo._id, pKarim._id, pLucas._id, coachSarah._id],
      commentsCount: 2,
    });
    await Comment.create({
      post: post2._id,
      user: playerDemo._id,
      content: 'Just submitted my application! Looking forward to the trial date.',
    });

    const post3 = await Post.create({
      author: coachDemo._id,
      content: 'Tactical Insight: Modern football requires midfielders who can execute scanning frequencies of 0.5 scans per second before receiving the ball. Awareness creates time; time creates goals. What drills do you use to improve spatial awareness? 🧠📋',
      category: 'Training',
      likes: [playerDemo._id, coachSarah._id, pTariq._id, scoutHans._id],
      commentsCount: 1,
    });
    await Comment.create({
      post: post3._id,
      user: pTariq._id,
      content: 'We use dynamic color-coned shoulder check drills during rondos. Massive improvement in match tempo!',
    });

    const post4 = await Post.create({
      author: pMateo._id,
      content: 'Hat-trick in today’s friendly! ⚽⚽⚽ Finishing drills paying off every single morning. Grateful for my teammates delivering pinpoint service.',
      category: 'Match',
      media: [
        { url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80', type: 'image' },
      ],
      likes: [playerDemo._id, pKarim._id, coachDiego._id],
      commentsCount: 1,
    });

    const post5 = await Post.create({
      author: scoutDemo._id,
      content: 'Just completed our summer scouting tour across 12 youth tournaments. The technical quality and athleticism emerging from unattached athletes on AthleteX is unprecedented. Scouts and clubs must look beyond traditional academy pipelines!',
      category: 'Career',
      likes: [coachDemo._id, adminUser._id, playerDemo._id, scoutDavid._id],
      commentsCount: 0,
    });

    console.log('🤝 Creating Connections, Messages & Notifications...');

    // 9. CONNECTIONS
    // Marcus <-> Coach Roberto (Accepted)
    await Connection.create({
      sender: playerDemo._id,
      receiver: coachDemo._id,
      status: 'accepted',
    });

    // Marcus <-> Scout Jean-Paul (Accepted)
    await Connection.create({
      sender: scoutDemo._id,
      receiver: playerDemo._id,
      status: 'accepted',
    });

    // Marcus <-> Mateo (Accepted)
    await Connection.create({
      sender: playerDemo._id,
      receiver: pMateo._id,
      status: 'accepted',
    });

    // Coach Sarah -> Marcus (Pending)
    await Connection.create({
      sender: coachSarah._id,
      receiver: playerDemo._id,
      status: 'pending',
    });

    // Marcus -> Team Metro City (Accepted)
    await Connection.create({
      sender: playerDemo._id,
      receiver: teamDemo._id,
      status: 'accepted',
    });

    // 10. MESSAGES
    const conv1 = [playerDemo._id.toString(), coachDemo._id.toString()].sort().join('_');
    await Message.create({
      sender: coachDemo._id,
      receiver: playerDemo._id,
      conversationId: conv1,
      message: 'Hello Marcus, reviewed your tape against London U21. Your tactical awareness in the half-spaces is exceptional.',
      read: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
    });
    await Message.create({
      sender: playerDemo._id,
      receiver: coachDemo._id,
      conversationId: conv1,
      message: 'Thank you Coach Roberto! I really appreciate the feedback. I am preparing for the upcoming trial match.',
      read: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    });
    await Message.create({
      sender: coachDemo._id,
      receiver: playerDemo._id,
      conversationId: conv1,
      message: 'Make sure to bring your match fitness certificate. We will have scouts from two Championship sides observing.',
      read: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 15),
    });

    const conv2 = [playerDemo._id.toString(), scoutDemo._id.toString()].sort().join('_');
    await Message.create({
      sender: scoutDemo._id,
      receiver: playerDemo._id,
      conversationId: conv2,
      message: 'Bonjour Marcus! Are you available for a trial assessment showcase in Paris next month?',
      read: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    });
    await Message.create({
      sender: playerDemo._id,
      receiver: scoutDemo._id,
      conversationId: conv2,
      message: 'Yes Jean-Paul, I would love to attend. Could you share the schedule details?',
      read: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20),
    });

    // 11. NOTIFICATIONS
    await Notification.create({
      recipient: playerDemo._id,
      sender: coachDemo._id,
      type: 'connection_accepted',
      message: 'Coach Roberto Mancini accepted your connection request',
      relatedId: coachDemo._id.toString(),
    });

    await Notification.create({
      recipient: playerDemo._id,
      sender: coachSarah._id,
      type: 'connection_request',
      message: 'Sarah Jenkins sent you a connection request',
      relatedId: coachSarah._id.toString(),
    });

    await Notification.create({
      recipient: playerDemo._id,
      sender: teamDemo._id,
      type: 'application_status',
      message: 'Your application for "Elite U21 First Team Pathway & Club Trials" status was updated to: Shortlisted',
      relatedId: opp1._id.toString(),
    });

    await Notification.create({
      recipient: playerDemo._id,
      sender: coachDemo._id,
      type: 'message',
      message: 'Coach Roberto Mancini sent you a new message',
      relatedId: coachDemo._id.toString(),
    });

    // 12. REPORTS (for Admin moderation demo)
    await Report.create({
      reporter: pMateo._id,
      targetType: 'post',
      targetId: post4._id.toString(),
      reason: 'Spam',
      details: 'Test duplicate submission for reporting moderation demo.',
      status: 'Pending',
    });

    console.log('✅ AthleteX database seeded successfully with comprehensive demo data!');
    console.log('==================================================');
    console.log('🔑 DEMO CREDENTIALS:');
    console.log('   Player: player@athletex.demo / Demo@123');
    console.log('   Coach:  coach@athletex.demo  / Demo@123');
    console.log('   Scout:  scout@athletex.demo  / Demo@123');
    console.log('   Team:   team@athletex.demo   / Demo@123');
    console.log('   Admin:  admin@athletex.demo  / Admin@123');
    console.log('==================================================');
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

// If run directly via node seed/seedData.js
if (require.main === module) {
  seedAllData().then(() => process.exit(0));
}

module.exports = seedAllData;
