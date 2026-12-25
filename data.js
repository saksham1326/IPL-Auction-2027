/**
 * data.js — IPL Fantasy Auction 2027
 * ===================================
 * Single source of truth for all team and player data.
 * Edit team owners, colors, and retained players here.
 *
 * FIELD GUIDE
 * -----------
 * id            : short lowercase identifier used in CSS/JS references
 * name          : full franchise name
 * code          : 2–4 letter abbreviation shown on badges
 * owners        : array of player names who own/manage this fantasy team
 * primaryColor  : main brand hex color (used for card backgrounds, headers)
 * secondaryColor: accent hex color (used for highlights, text contrast)
 * purseTotal    : total purse in Crore (₹) — always 120 Cr per IPL rules
 * leaderboardPoints: current leaderboard score
 * players       : retained players (3–5), each with the fields below
 *
 * PLAYER FIELD GUIDE
 * ------------------
 * name           : cricketer's full name
 * role           : BAT (Batsman) | BOWL (Bowler) | AR (All-Rounder) | WK (Wicket-Keeper)
 * retentionPrice : amount spent retaining this player (Cr) — IPL tiers: 16.5 / 14 / 11 / 7 / 4
 * fantasyPoints  : last-season fantasy points earned (used for stats & bar charts)
 * photoUrl       : transparent player PNG path — leave "" to use a team-colored silhouette
 * logoUrl        : optional team logo PNG path on the team object
 */

// ─────────────────────────────────────────────
// Edit team data here
// ─────────────────────────────────────────────
window.IPL_DATA = {
  "teams": [
    {
      "id": "gt",
      "name": "Gujarat Titans",
      "code": "GT",
      "owners": [
        "Saksham"
      ],
      "primaryColor": "#396aa2",
      "secondaryColor": "#D9B34A",
      "logoUrl": "Gujarat Titans Crest Logo.png",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "KL Rahul",
          "role": "WK",
          "retentionPrice": 24.5,
          "fantasyPoints": 0,
          "photoUrl": "KL Rahul in Gujarat Titans Jersey.png",
          "retained": true,
          "viceCaptain": true
        },
        {
          "name": "Shubman Gill",
          "role": "BAT",
          "retentionPrice": 21.5,
          "fantasyPoints": 0,
          "photoUrl": "Shubman Gill in Gujarat Titans Jersey.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Jasprit Bumrah",
          "role": "BOWL",
          "retentionPrice": 20,
          "fantasyPoints": 0,
          "photoUrl": "Jasprit Bumrah in Gujarat Titans Jersey.png",
          "retained": true
        },
        {
          "name": "Kuldeep Yadav",
          "role": "BOWL",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Kuldeep Yadav.png"
        },
        {
          "name": "Khaleel Ahmed",
          "role": "BOWL",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "Khaleel Ahmed in Gujarat Titans jersey.png"
        },
        {
          "name": "Avesh Khan",
          "role": "BOWL",
          "retentionPrice": 7,
          "fantasyPoints": 0,
          "photoUrl": "Avesh Khan.png"
        },
        {
          "name": "Prasidh Krishna",
          "role": "BOWL",
          "retentionPrice": 9,
          "fantasyPoints": 0,
          "photoUrl": "Prasidh Krishna.png"
        },
        {
          "name": "Mukesh Kumar",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Mukesh Kumar.png"
        },
        {
          "name": "Suyash Sharma",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Suyash Sharma.png"
        },
        {
          "name": "Lungi Ngidi",
          "role": "BOWL",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Lungi Ngidi.png"
        },
        {
          "name": "Tushar Deshpande",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Tushar Deshpande.png"
        },
        {
          "name": "Harshit Rana",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Harshit Rana.png"
        },
        {
          "name": "Nandre Burger",
          "role": "BOWL",
          "retentionPrice": 1,
          "fantasyPoints": 0,
          "photoUrl": "Nandre Burger.png"
        }
      ],
      "totalSpent": 120,
      "purseRemaining": 0,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "dc",
      "name": "Delhi Capitals",
      "code": "DC",
      "owners": [
        "Sujal"
      ],
      "primaryColor": "#004C97",
      "secondaryColor": "#EF3340",
      "logoUrl": "DC.webp",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Sai Sudharsan",
          "role": "BAT",
          "retentionPrice": 18.5,
          "fantasyPoints": 0,
          "photoUrl": "Sai sudharshan.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Cameron Green",
          "role": "AR",
          "retentionPrice": 12,
          "fantasyPoints": 0,
          "photoUrl": "Cameron Green.png",
          "retained": true
        },
        {
          "name": "Bhuvneshwar Kumar",
          "role": "BOWL",
          "retentionPrice": 6.5,
          "fantasyPoints": 0,
          "photoUrl": "Bhuvneshwar Kumar.png",
          "retained": true
        },
        {
          "name": "Nicholas Pooran",
          "role": "WK",
          "retentionPrice": 17,
          "fantasyPoints": 0,
          "photoUrl": "Nicholas Pooran.png"
        },
        {
          "name": "Arshdeep Singh",
          "role": "BOWL",
          "retentionPrice": 18,
          "fantasyPoints": 0,
          "photoUrl": "Arshdeep Singh.png"
        },
        {
          "name": "Dewald Brevis",
          "role": "BAT",
          "retentionPrice": 7,
          "fantasyPoints": 0,
          "photoUrl": "Dewald Brevis.png"
        },
        {
          "name": "Devdutt Paddikal",
          "role": "BAT",
          "retentionPrice": 16,
          "fantasyPoints": 0,
          "photoUrl": "Devdutt Padikkal.png",
          "viceCaptain": true
        },
        {
          "name": "Harshal Patel",
          "role": "BOWL",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Harshal Patel.png"
        },
        {
          "name": "Deepak Chahar",
          "role": "BOWL",
          "retentionPrice": 9,
          "fantasyPoints": 0,
          "photoUrl": "Deepak Chahar.png"
        },
        {
          "name": "Sandeep Sharma",
          "role": "BOWL",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Sandeep Sharma.png"
        },
        {
          "name": "Mukesh Choudhary",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Mukesh Choudhary.png"
        },
        {
          "name": "Eeshan Malinga",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Eshan Malinga.png"
        },
        {
          "name": "Nahid Rana",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Nahid Rana.png"
        },
        {
          "name": "Suryansh Shedge",
          "role": "AR",
          "retentionPrice": 1,
          "fantasyPoints": 0,
          "photoUrl": "Suryansh Shedge.png"
        }
      ],
      "totalSpent": 119,
      "purseRemaining": 1,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "pbks",
      "name": "Punjab Kings",
      "code": "PBKS",
      "owners": [
        "Jagdeep"
      ],
      "primaryColor": "#AA1E2C",
      "secondaryColor": "#FFFFFF",
      "logoUrl": "PBKS.webp",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Yashasvi Jaiswal",
          "role": "BAT",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Yashasvi Jaiswal.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Finn Allen",
          "role": "WK",
          "retentionPrice": 12,
          "fantasyPoints": 0,
          "photoUrl": "FIn Allen.png",
          "retained": true
        },
        {
          "name": "Tilak Verma",
          "role": "BAT",
          "retentionPrice": 13.5,
          "fantasyPoints": 0,
          "photoUrl": "Tilak Verma.png",
          "retained": true
        },
        {
          "name": "Ruturaj Gaikwad",
          "role": "BAT",
          "retentionPrice": 17,
          "fantasyPoints": 0,
          "photoUrl": "Ruturaj Gaikwad.png",
          "viceCaptain": true
        },
        {
          "name": "Ryan Rickelton",
          "role": "WK",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Ryan Rickelton.png"
        },
        {
          "name": "Sunil Narine",
          "role": "AR",
          "retentionPrice": 16,
          "fantasyPoints": 0,
          "photoUrl": "Sunil Narine.png"
        },
        {
          "name": "Rashid Khan",
          "role": "AR",
          "retentionPrice": 16,
          "fantasyPoints": 0,
          "photoUrl": "Rashid Khan.png"
        },
        {
          "name": "Noor Ahmad",
          "role": "BOWL",
          "retentionPrice": 5,
          "fantasyPoints": 0,
          "photoUrl": "Noor Ahmad.png"
        },
        {
          "name": "Aquib Nabi",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Auqib Nabi.png"
        },
        {
          "name": "T Natrajan",
          "role": "BOWL",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "T Natarajan.png"
        },
        {
          "name": "Harpreet Brar",
          "role": "AR",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Harpreet Brar.png"
        },
        {
          "name": "Anrich Nortje",
          "role": "BOWL",
          "retentionPrice": 0.5,
          "fantasyPoints": 0,
          "photoUrl": "Anrich Nortje.png"
        }
      ],
      "totalSpent": 120,
      "purseRemaining": 0,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "mi",
      "name": "Mumbai Indians",
      "code": "MI",
      "owners": [
        "Rajdeep"
      ],
      "primaryColor": "#004BA0",
      "secondaryColor": "#D1AB3E",
      "logoUrl": "MI logo.png",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Ishan Kishan",
          "role": "WK",
          "retentionPrice": 18,
          "fantasyPoints": 0,
          "photoUrl": "Ishan Kishan in Mumbai Indians Jersey.png",
          "retained": true,
          "viceCaptain": true
        },
        {
          "name": "Abhishek Sharma",
          "role": "AR",
          "retentionPrice": 20,
          "fantasyPoints": 0,
          "photoUrl": "Abhishek Sharma in MI.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Prabhsimran Singh",
          "role": "WK",
          "retentionPrice": 7,
          "fantasyPoints": 0,
          "photoUrl": "Prabhsimran Singh in MI.png",
          "retained": true
        },
        {
          "name": "Phil Salt",
          "role": "WK",
          "retentionPrice": 20,
          "fantasyPoints": 0,
          "photoUrl": "Phil Salt.png"
        },
        {
          "name": "Nehal Wadhera",
          "role": "BAT",
          "retentionPrice": 8,
          "fantasyPoints": 0,
          "photoUrl": "Nehal Wadhera.png"
        },
        {
          "name": "Shurfane Rutherford",
          "role": "BAT",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Sherfane Rutherford.png"
        },
        {
          "name": "Akash Deep",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Akash Deep.png"
        },
        {
          "name": "Jacob Duffy",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Jacob Duffy.png"
        },
        {
          "name": "Will Jacks",
          "role": "AR",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "Will Jacks.png"
        },
        {
          "name": "Jason Holder",
          "role": "AR",
          "retentionPrice": 5,
          "fantasyPoints": 0,
          "photoUrl": "Jason Holder.png"
        },
        {
          "name": "Shai Hope",
          "role": "WK",
          "retentionPrice": 17,
          "fantasyPoints": 0,
          "photoUrl": "Shai Hope.png"
        },
        {
          "name": "Sameer Rizvi",
          "role": "BAT",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Sameer Rizvi.png"
        },
        {
          "name": "B Yeswanth",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Bailapudi Yeswanth.png"
        },
        {
          "name": "Sonny Baker",
          "role": "BOWL",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Sonny Baker.png"
        }
      ],
      "totalSpent": 120,
      "purseRemaining": 0,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "kkr",
      "name": "Kolkata Knight Riders",
      "code": "KKR",
      "owners": [
        "Kartik",
        "Pratik"
      ],
      "primaryColor": "#3A225D",
      "secondaryColor": "#F5D130",
      "logoUrl": "Kolkata-Knight-Riders-Logo.png",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Heinrich Klaasen",
          "role": "WK",
          "retentionPrice": 17.5,
          "fantasyPoints": 0,
          "photoUrl": "Heinrich Klaasen in KKR Purple.png",
          "retained": true,
          "viceCaptain": true
        },
        {
          "name": "MD Siraj",
          "role": "BOWL",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "MD siraj.png",
          "retained": true
        },
        {
          "name": "Varun Chakravarthy",
          "role": "BOWL",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Varun Chakaravarthy in KKR Purple.png",
          "retained": true
        },
        {
          "name": "Quinton de Kock",
          "role": "WK",
          "retentionPrice": 5,
          "fantasyPoints": 0,
          "photoUrl": "Quinton de Kock.png"
        },
        {
          "name": "Rohit Sharma",
          "role": "BAT",
          "retentionPrice": 24,
          "fantasyPoints": 0,
          "photoUrl": "Rohit Sharma.png",
          "captain": true
        },
        {
          "name": "Josh Inglis",
          "role": "WK",
          "retentionPrice": 7,
          "fantasyPoints": 0,
          "photoUrl": "Josh Inglis.png"
        },
        {
          "name": "Shashank Singh",
          "role": "BAT",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "Shashank Singh.png"
        },
        {
          "name": "Nitish Rana",
          "role": "BAT",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "Nitish Rana.png"
        },
        {
          "name": "Romario Shepherd",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Romario Shepherd.png"
        },
        {
          "name": "Shivam Dube",
          "role": "AR",
          "retentionPrice": 12,
          "fantasyPoints": 0,
          "photoUrl": "Shivam Dube.png"
        },
        {
          "name": "Jitesh Sharma",
          "role": "WK",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Jitesh Sharma.png"
        },
        {
          "name": "Nathan Ellis",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Nathan Ellis.png"
        },
        {
          "name": "Brijesh Sharma",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Brijesh Sharma.png"
        }
      ],
      "totalSpent": 119.5,
      "purseRemaining": 0.5,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "srh",
      "name": "Sunrisers Hyderabad",
      "code": "SRH",
      "owners": [
        "Akash"
      ],
      "primaryColor": "#f77321",
      "secondaryColor": "#ff4800",
      "logoUrl": "SRH.webp",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Shreyas Iyer",
          "role": "BAT",
          "retentionPrice": 20,
          "fantasyPoints": 0,
          "photoUrl": "Shreyas Iyer in SRH Orange and Black.png",
          "retained": true,
          "viceCaptain": true
        },
        {
          "name": "Jos Buttler",
          "role": "WK",
          "retentionPrice": 19,
          "fantasyPoints": 0,
          "photoUrl": "Jos Buttler in SRH Jersey Cutout.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Kagiso Rabada",
          "role": "BOWL",
          "retentionPrice": 17.5,
          "fantasyPoints": 0,
          "photoUrl": "Kagiso Rabada.png",
          "retained": true
        },
        {
          "name": "Yuzi Chahal",
          "role": "BOWL",
          "retentionPrice": 10,
          "fantasyPoints": 0,
          "photoUrl": "Yuzvendra Chahal.png"
        },
        {
          "name": "Tristan Stubbs",
          "role": "BAT",
          "retentionPrice": 10,
          "fantasyPoints": 0,
          "photoUrl": "Tristan Stubbs.png"
        },
        {
          "name": "Abdul Samad",
          "role": "BAT",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Abdul Samad.png"
        },
        {
          "name": "Ravi Bishnoi",
          "role": "BOWL",
          "retentionPrice": 9,
          "fantasyPoints": 0,
          "photoUrl": "Ravi Bishnoi.png"
        },
        {
          "name": "Vaibhav Arora",
          "role": "BOWL",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Vaibhav Arora.png"
        },
        {
          "name": "Washington Sundar",
          "role": "AR",
          "retentionPrice": 8,
          "fantasyPoints": 0,
          "photoUrl": "Washington Sundar.png"
        },
        {
          "name": "Donovan Ferreira",
          "role": "BAT",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Donovan Ferreira.png"
        },
        {
          "name": "Mohsin Khan",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Mohsin Khan.png"
        },
        {
          "name": "Prince Yadav",
          "role": "BOWL",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "Prince Yadav.png"
        },
        {
          "name": "Rasikh Salam Dar",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Rasikh Salam Dar.png"
        },
        {
          "name": "Jack Edwards",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Jack Edwards.png"
        }
      ],
      "totalSpent": 119.5,
      "purseRemaining": 0.5,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "lsg",
      "name": "Lucknow Super Giants",
      "code": "LSG",
      "owners": [
        "Suyash"
      ],
      "primaryColor": "#7A1735",
      "secondaryColor": "#35A9E8",
      "logoUrl": "LSG.png",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Sanju Samson",
          "role": "WK",
          "retentionPrice": 25,
          "fantasyPoints": 0,
          "photoUrl": "Sanju Samson.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Priyansh Arya",
          "role": "BAT",
          "retentionPrice": 8.5,
          "fantasyPoints": 0,
          "photoUrl": "Priyansh Arya in LSG Jersey.png",
          "retained": true
        },
        {
          "name": "Rishabh Pant",
          "role": "WK",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Rishabh Pant.png",
          "viceCaptain": true
        },
        {
          "name": "Josh Hazlewood",
          "role": "BOWL",
          "retentionPrice": 18,
          "fantasyPoints": 0,
          "photoUrl": "Josh Hazlewood.png"
        },
        {
          "name": "Trent Boult",
          "role": "BOWL",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Trent Boult.png"
        },
        {
          "name": "Ayush Badoni",
          "role": "BAT",
          "retentionPrice": 7,
          "fantasyPoints": 0,
          "photoUrl": "Ayush Badoni.png"
        },
        {
          "name": "David Miller",
          "role": "BAT",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "David Miller.png"
        },
        {
          "name": "Rinku Singh",
          "role": "BAT",
          "retentionPrice": 10,
          "fantasyPoints": 0,
          "photoUrl": "Rinku Singh.png"
        },
        {
          "name": "Mitchell Santner",
          "role": "AR",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Mitchell Santner.png"
        },
        {
          "name": "Ashutosh Sharma",
          "role": "BAT",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Ashutosh Sharma.png"
        },
        {
          "name": "Mukul Choudhary",
          "role": "WK",
          "retentionPrice": 3,
          "fantasyPoints": 0,
          "photoUrl": "Mukul Choudhary.png"
        },
        {
          "name": "Shimron Hetmyer",
          "role": "BAT",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Shimron Hetmyer.png"
        },
        {
          "name": "Ramandeep Singh",
          "role": "BAT",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Ramandeep Singh.png"
        }
      ],
      "totalSpent": 118.5,
      "purseRemaining": 1.5,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "rcb",
      "name": "Royal Challengers Bengaluru",
      "code": "RCB",
      "owners": [
        "Ketan"
      ],
      "primaryColor": "#C8102E",
      "secondaryColor": "#FFD700",
      "logoUrl": "RCB.png",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Virat Kohli",
          "role": "BAT",
          "retentionPrice": 31,
          "fantasyPoints": 0,
          "photoUrl": "Virat Kohli in RCB Jersey.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "Rajat Patidar",
          "role": "BAT",
          "retentionPrice": 8,
          "fantasyPoints": 0,
          "photoUrl": "Rajat Patidar in RCB Jersey.png",
          "retained": true
        },
        {
          "name": "Suryakumar Yadav",
          "role": "BAT",
          "retentionPrice": 20,
          "fantasyPoints": 0,
          "photoUrl": "suryakumar_yadav.png"
        },
        {
          "name": "Hardik Pandya",
          "role": "AR",
          "retentionPrice": 20,
          "fantasyPoints": 0,
          "photoUrl": "Hardik Pandya in RCB Jersey.png",
          "viceCaptain": true
        },
        {
          "name": "Digvesh Rathi",
          "role": "BOWL",
          "retentionPrice": 5,
          "fantasyPoints": 0,
          "photoUrl": "digvesh_rathi.png"
        },
        {
          "name": "Mayank Yadav",
          "role": "BOWL",
          "retentionPrice": 5,
          "fantasyPoints": 0,
          "photoUrl": "mayank_yadav.png"
        },
        {
          "name": "Abhishek Porel",
          "role": "WK",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "abhishek_porel.png"
        },
        {
          "name": "Angkrish Raghuvanshi",
          "role": "BAT",
          "retentionPrice": 11,
          "fantasyPoints": 0,
          "photoUrl": "angkrish_raghuvanshi.png"
        },
        {
          "name": "Tim David",
          "role": "BAT",
          "retentionPrice": 8,
          "fantasyPoints": 0,
          "photoUrl": "tim_david.png"
        },
        {
          "name": "Naman Dhir",
          "role": "BAT",
          "retentionPrice": 8,
          "fantasyPoints": 0,
          "photoUrl": "naman_dhir.png"
        },
        {
          "name": "Gurnoor Brar",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "gurnoor_brar.png"
        }
      ],
      "totalSpent": 120,
      "purseRemaining": 0,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "rr",
      "name": "Rajasthan Royals",
      "code": "RR",
      "owners": [
        "Jayesh"
      ],
      "primaryColor": "#2D2A6E",
      "secondaryColor": "#FF69B4",
      "logoUrl": "RR.webp",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Jofra Archer",
          "role": "BOWL",
          "retentionPrice": 6,
          "fantasyPoints": 0,
          "photoUrl": "Jofra Archer in Rajasthan Royals Jersey.png",
          "retained": true
        },
        {
          "name": "Ayush Mhatre",
          "role": "BAT",
          "retentionPrice": 2.8,
          "fantasyPoints": 0,
          "photoUrl": "Ayush Mhatre.png",
          "retained": true
        },
        {
          "name": "Krunal Pandya",
          "role": "AR",
          "retentionPrice": 7,
          "fantasyPoints": 0,
          "photoUrl": "Krunal Pandya in Rajasthan Royals Jersey.png",
          "retained": true
        },
        {
          "name": "Ben Stokes",
          "role": "AR",
          "retentionPrice": 24,
          "fantasyPoints": 0,
          "photoUrl": "ben_stokes.png",
          "captain": true
        },
        {
          "name": "Pat Cummins",
          "role": "AR",
          "retentionPrice": 18,
          "fantasyPoints": 0,
          "photoUrl": "pat_cummins.png"
        },
        {
          "name": "Shahrukh Khan",
          "role": "BAT",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "shahrukh_khan.png"
        },
        {
          "name": "Dhruv Jurel",
          "role": "WK",
          "retentionPrice": 13,
          "fantasyPoints": 0,
          "photoUrl": "dhruv_jurel.png",
          "viceCaptain": true
        },
        {
          "name": "Kartik Sharma",
          "role": "WK",
          "retentionPrice": 5,
          "fantasyPoints": 0,
          "photoUrl": "kartik_sharma.png"
        },
        {
          "name": "Riyan Parag",
          "role": "BAT",
          "retentionPrice": 13,
          "fantasyPoints": 0,
          "photoUrl": "riyan_parag.png"
        },
        {
          "name": "Cooper Conolly",
          "role": "AR",
          "retentionPrice": 12,
          "fantasyPoints": 0,
          "photoUrl": "cooper_connolly.png"
        },
        {
          "name": "VijayKumar Vyshak",
          "role": "BOWL",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "vijaykumar_vyshak.png"
        },
        {
          "name": "Nitish Kumar Reddy",
          "role": "AR",
          "retentionPrice": 12,
          "fantasyPoints": 0,
          "photoUrl": "nitish_kumar_reddy.png"
        },
        {
          "name": "Vipraj Nigam",
          "role": "AR",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "vipraj_nigam.png"
        }
      ],
      "totalSpent": 118.8,
      "purseRemaining": 1.2,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    },
    {
      "id": "csk",
      "name": "Chennai Super Kings",
      "code": "CSK",
      "owners": [
        "Rushi"
      ],
      "primaryColor": "#FFCB05",
      "secondaryColor": "#005BAB",
      "logoUrl": "chennai-super-kings-logo-csk-logo-icon-on-transparent-background-free-png.webp",
      "purseTotal": 120,
      "leaderboardPoints": 0,
      "players": [
        {
          "name": "Vaibhav Sooryavanshi",
          "role": "BAT",
          "retentionPrice": 13,
          "fantasyPoints": 0,
          "photoUrl": "Vaibhav Sooryavanshi.png",
          "retained": true,
          "captain": true
        },
        {
          "name": "MD Shami",
          "role": "BOWL",
          "retentionPrice": 9,
          "fantasyPoints": 0,
          "photoUrl": "Mohammed Shami in CSK Yellow.png",
          "retained": true
        },
        {
          "name": "Matheesha Pathirana",
          "role": "BOWL",
          "retentionPrice": 13,
          "fantasyPoints": 0,
          "photoUrl": "Matheesha Pathirana.png"
        },
        {
          "name": "Marcus Stoinis",
          "role": "AR",
          "retentionPrice": 9,
          "fantasyPoints": 0,
          "photoUrl": "Marcus Stoinis.png"
        },
        {
          "name": "Ravindra Jadeja",
          "role": "AR",
          "retentionPrice": 16,
          "fantasyPoints": 0,
          "photoUrl": "Ravindra Jadeja.png",
          "viceCaptain": true
        },
        {
          "name": "Axar Patel",
          "role": "AR",
          "retentionPrice": 15,
          "fantasyPoints": 0,
          "photoUrl": "Axar Patel.png"
        },
        {
          "name": "Aiden Markram",
          "role": "BAT",
          "retentionPrice": 12,
          "fantasyPoints": 0,
          "photoUrl": "Aiden Markram.png"
        },
        {
          "name": "Sai Kishore",
          "role": "BOWL",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Sai Kishore.png"
        },
        {
          "name": "Shardul Thakur",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Shardul Thakur.png"
        },
        {
          "name": "Venkatesh Iyer",
          "role": "AR",
          "retentionPrice": 2,
          "fantasyPoints": 0,
          "photoUrl": "Venkatesh Iyer.png"
        },
        {
          "name": "Siddhart Joon",
          "role": "BAT",
          "retentionPrice": 10,
          "fantasyPoints": 0,
          "photoUrl": "Siddharth Joon.png"
        },
        {
          "name": "Sam Curran",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Sam Curran.png"
        },
        {
          "name": "Jamie Overton",
          "role": "AR",
          "retentionPrice": 4,
          "fantasyPoints": 0,
          "photoUrl": "Jamie Overton.png"
        }
      ],
      "totalSpent": 115,
      "purseRemaining": 5,
      "totalFantasyPoints": 0,
      "maxFantasyPoints": 0
    }
  ]
};

// AUTO-COMPUTED STATS — do not edit below this line
// These values are derived automatically every time the page loads.
// ─────────────────────────────────────────────────────────────────────────────

(function computeStats() {
  const teams = window.IPL_DATA.teams;

  // Step 1: compute per-team aggregates
  teams.forEach(function (team) {
    // Sum of retention prices paid for all retained players
    team.totalSpent = team.players.reduce(function (sum, p) {
      return sum + p.retentionPrice;
    }, 0);
    // Round to 2 decimal places to avoid floating-point drift (e.g. 16.5 + 14 + ...)
    team.totalSpent = Math.round(team.totalSpent * 100) / 100;

    // Remaining auction purse
    team.purseRemaining = Math.round((team.purseTotal - team.totalSpent) * 100) / 100;

    // Total fantasy points across all retained players
    team.totalFantasyPoints = team.players.reduce(function (sum, p) {
      return sum + p.fantasyPoints;
    }, 0);
  });

  // Step 2: find the global maximum totalFantasyPoints (used for bar chart normalisation)
  var max = teams.reduce(function (m, team) {
    return Math.max(m, team.totalFantasyPoints);
  }, 0);

  teams.forEach(function (team) {
    team.maxFantasyPoints = max; // same value on every team — handy for chart components
  });

  console.log(
    "[IPL_DATA] Loaded " + teams.length + " teams. " +
    "Max totalFantasyPoints = " + max
  );
})();
