// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Navigating the 'No': Mastering Constructive Refusals in High-Stakes Deals",
    "date": "2026-10-16T03:48:14.882148",
    "duration_sec": 1387.78,
    "duration_min": 23.13,
    "video_file": "podcast_ep1_20261016_032704.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "The Art of the Ask: Strategic Requests for Resources and Support",
    "date": "2026-10-16T06:23:46.691341",
    "duration_sec": 1320.69,
    "duration_min": 22.01,
    "video_file": "podcast_ep2_20261016_060508.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Bridging the Divide: Persuasive Language for Cross-Departmental Collaboration",
    "date": "2026-10-17T06:08:56.875271",
    "duration_sec": 1192.89,
    "duration_min": 19.88,
    "video_file": "podcast_ep3_20261017_055119.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "The Power of Pause: Strategic Silence in Executive Negotiations",
    "date": "2026-10-18T06:28:49.303188",
    "duration_sec": 1284.44,
    "duration_min": 21.41,
    "video_file": "podcast_ep4_20261018_061715.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "The Art of the Pivot: Gracefully Shifting Strategy in Crisis",
    "date": "2026-10-19T06:49:05.386770",
    "duration_sec": 1344.89,
    "duration_min": 22.41,
    "video_file": "podcast_ep5_20261019_062929.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Decoding the Unspoken: Mastering Subtext in Executive Communications",
    "date": "2026-10-20T06:36:22.610641",
    "duration_sec": 1292.4,
    "duration_min": 21.54,
    "video_file": "podcast_ep6_20261020_061715.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "The Art of the Advocate: Championing Your Ideas in Executive Meetings",
    "date": "2026-10-21T06:35:09.574145",
    "duration_sec": 1298.26,
    "duration_min": 21.64,
    "video_file": "podcast_ep7_20261021_061715.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "The Diplomat's Gambit: Navigating Uncomfortable Truths with Tact and Authority",
    "date": "2026-10-22T06:31:55.595945",
    "duration_sec": 1260.69,
    "duration_min": 21.01,
    "video_file": "podcast_ep8_20261022_062014.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "The Architect of Agreement: Building Consensus in Contentious Boardroom Battles",
    "date": "2026-10-23T06:29:01.437934",
    "duration_sec": 1210.03,
    "duration_min": 20.17,
    "video_file": "podcast_ep9_20261023_061414.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "The Executive's Edge: Mastering the Art of Strategic Feedback",
    "date": "2026-10-24T06:36:52.010012",
    "duration_sec": 1360.46,
    "duration_min": 22.67,
    "video_file": "podcast_ep10_20261024_060922.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "The Counter-Offer Catalyst: Steering Negotiations Towards Mutual Gain",
    "date": "2026-10-25T06:54:36.995553",
    "duration_sec": 1374.45,
    "duration_min": 22.91,
    "video_file": "podcast_ep11_20261025_062948.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "The Strategic Reframe: Turning Objections into Opportunities",
    "date": "2026-10-26T07:33:15.376919",
    "duration_sec": 1175.69,
    "duration_min": 19.59,
    "video_file": "podcast_ep12_20261026_070429.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "The Leverage Leap: Mastering Influence in High-Stakes Negotiations",
    "date": "2026-10-27T07:02:16.199970",
    "duration_sec": 1379.35,
    "duration_min": 22.99,
    "video_file": "podcast_ep13_20261027_063409.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "The Pre-Emptive Strike: Mastering Proactive Communication to Disarm Conflict",
    "date": "2026-10-28T07:35:18.385808",
    "duration_sec": 1355.23,
    "duration_min": 22.59,
    "video_file": "podcast_ep14_20261028_070456.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "The Art of the Soft Landing: Delivering Difficult News with Executive Grace",
    "date": "2026-10-29T07:43:31.738408",
    "duration_sec": 1276.7,
    "duration_min": 21.28,
    "video_file": "podcast_ep15_20261029_072614.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "The Unspoken Agenda: Unearthing Hidden Motivations in High-Stakes Conversations",
    "date": "2026-10-30T07:50:37.715607",
    "duration_sec": 1301.49,
    "duration_min": 21.69,
    "video_file": "podcast_ep16_20261030_072930.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "The Art of the Concession: Strategic Give-and-Take in Executive Negotiations",
    "date": "2026-10-31T07:34:42.700283",
    "duration_sec": 1259.13,
    "duration_min": 20.99,
    "video_file": "podcast_ep17_20261031_071603.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "The Executive's Echo Chamber: Breaking Through Silos with Strategic Inquiry",
    "date": "2026-11-01T08:08:03.743730",
    "duration_sec": 1323.79,
    "duration_min": 22.06,
    "video_file": "podcast_ep18_20261101_074829.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "The Architect of Influence: Crafting Compelling Arguments for Executive Buy-In",
    "date": "2026-11-02T08:13:20.035701",
    "duration_sec": 1231.65,
    "duration_min": 20.53,
    "video_file": "podcast_ep19_20261102_075453.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "The Art of the Strategic Apology: Repairing Relationships and Rebuilding Trust",
    "date": "2026-11-03T08:36:51.289180",
    "duration_sec": 1354.85,
    "duration_min": 22.58,
    "video_file": "podcast_ep20_20261103_081514.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "The Strategic Sidetrack: Steering Conversations Without Derailing Goals",
    "date": "2026-11-04T08:05:12.757680",
    "duration_sec": 1292.28,
    "duration_min": 21.54,
    "video_file": "podcast_ep21_20261104_074624.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "The Art of the Agile Pivot: Mastering Adaptability in Dynamic Business Scenarios",
    "date": "2026-11-05T08:29:46.641584",
    "duration_sec": 1392.17,
    "duration_min": 23.2,
    "video_file": "podcast_ep22_20261105_080852.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "The Executive's Blueprint: Crafting Persuasive Proposals That Seal the Deal",
    "date": "2026-11-06T08:26:56.341422",
    "duration_sec": 1263.98,
    "duration_min": 21.07,
    "video_file": "podcast_ep23_20261106_081320.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "The Diplomat's Dance: Navigating Stakeholder Agendas with Grace and Precision",
    "date": "2026-11-07T07:49:11.767187",
    "duration_sec": 1235.97,
    "duration_min": 20.6,
    "video_file": "podcast_ep24_20261107_073007.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "The Art of the Echo: Amplifying Your Message for Maximum Executive Impact",
    "date": "2026-11-08T07:56:37.714024",
    "duration_sec": 1326.12,
    "duration_min": 22.1,
    "video_file": "podcast_ep25_20261108_074115.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "The Executive's Compass: Navigating Ambiguity with Confidence and Clarity",
    "date": "2026-11-09T08:37:44.091350",
    "duration_sec": 1342.1,
    "duration_min": 22.37,
    "video_file": "podcast_ep26_20261109_082120.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "The Art of the Anchoring Statement: Setting the Tone for Peak Negotiations",
    "date": "2026-11-10T09:03:02.728446",
    "duration_sec": 1366.51,
    "duration_min": 22.78,
    "video_file": "podcast_ep27_20261110_084224.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "The Executive's Shield: Deploying Diplomatic Deflection for Unwanted Proposals",
    "date": "2026-11-11T08:17:02.264656",
    "duration_sec": 1201.99,
    "duration_min": 20.03,
    "video_file": "podcast_ep28_20261111_075851.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "The Executive's Gambit: Mastering Strategic Silence to Control the Narrative",
    "date": "2026-11-12T08:54:52.416524",
    "duration_sec": 1365.0,
    "duration_min": 22.75,
    "video_file": "podcast_ep29_20261112_083803.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "The Executive's Leverage Play: Mastering the Art of Strategic Anchoring in Negotiations",
    "date": "2026-11-13T08:41:31.096966",
    "duration_sec": 1221.19,
    "duration_min": 20.35,
    "video_file": "podcast_ep30_20261113_082549.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "The Executive's Empathy Engine: Decoding Emotional Intelligence for Unshakeable Influence",
    "date": "2026-11-14T08:02:53.047243",
    "duration_sec": 1373.45,
    "duration_min": 22.89,
    "video_file": "podcast_ep31_20261114_074812.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "The Executive's Leverage Playbook: Mastering Strategic Framing for Unassailable Influence",
    "date": "2026-11-15T08:26:01.332870",
    "duration_sec": 1344.29,
    "duration_min": 22.4,
    "video_file": "podcast_ep32_20261115_080635.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "The Art of the 'No': Delivering Firm Yet Diplomatic Rejections",
    "date": "2026-11-16T08:30:35.347446",
    "duration_sec": 1360.27,
    "duration_min": 22.67,
    "video_file": "podcast_ep33_20261116_081532.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "The Executive Accord: Crafting Collaborative Solutions in Cross-Functional Conflict",
    "date": "2026-11-17T09:50:34.841218",
    "duration_sec": 1280.97,
    "duration_min": 21.35,
    "video_file": "podcast_ep34_20261117_093035.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "The Executive Navigator: Steering Through Ambiguous Instructions with Precision",
    "date": "2026-11-18T09:08:39.083298",
    "duration_sec": 1274.13,
    "duration_min": 21.24,
    "video_file": "podcast_ep35_20261118_084929.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "The Executive's 'Why Not?': Unlocking Innovation by Challenging Assumptions",
    "date": "2026-11-19T09:16:37.270781",
    "duration_sec": 1294.2,
    "duration_min": 21.57,
    "video_file": "podcast_ep36_20261119_090358.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "The Executive's 'Bridge Builder': Forging Alliances Across Divided Teams",
    "date": "2026-11-20T09:08:54.538393",
    "duration_sec": 1275.34,
    "duration_min": 21.26,
    "video_file": "podcast_ep37_20261120_085045.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "The Executive's 'What If': Mastering Hypotheticals for Strategic Advantage",
    "date": "2026-11-21T08:49:55.961042",
    "duration_sec": 1290.31,
    "duration_min": 21.51,
    "video_file": "podcast_ep38_20261121_083158.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "The Executive's 'Unsaid' Language: Decoding Subtext for Strategic Advantage",
    "date": "2026-11-22T08:39:37.234491",
    "duration_sec": 1373.52,
    "duration_min": 22.89,
    "video_file": "podcast_ep39_20261122_082610.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "The Executive's 'Yes, And...' Gambit: Building Consensus Through Collaborative Affirmation",
    "date": "2026-11-23T09:45:40.869969",
    "duration_sec": 1342.44,
    "duration_min": 22.37,
    "video_file": "podcast_ep40_20261123_092525.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "The Executive's 'Unlocking Agreement': Mastering the Art of Finding Common Ground in Stalled Negotiations",
    "date": "2026-11-24T11:35:49.947093",
    "duration_sec": 1275.98,
    "duration_min": 21.27,
    "video_file": "podcast_ep41_20261124_112121.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "The Executive's 'Pre-Mortem': Anticipating Risks Before They Materialize",
    "date": "2026-11-25T10:23:10.502625",
    "duration_sec": 1209.65,
    "duration_min": 20.16,
    "video_file": "podcast_ep42_20261125_100611.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "The Executive's Pivot Point: Navigating Unexpected Objections with Agile Diplomacy",
    "date": "2026-11-26T10:07:02.265271",
    "duration_sec": 1259.81,
    "duration_min": 21.0,
    "video_file": "podcast_ep43_20261126_095139.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "The Executive Symphony: Orchestrating Complex Team Dynamics for Peak Performance",
    "date": "2026-11-27T10:05:52.623913",
    "duration_sec": 1295.35,
    "duration_min": 21.59,
    "video_file": "podcast_ep44_20261127_095343.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 45,
    "topic": "The Executive's 'Pre-Approved' Permission: Navigating Unstated Authority and Implicit Trust",
    "date": "2026-11-28T09:24:07.715630",
    "duration_sec": 1243.37,
    "duration_min": 20.72,
    "video_file": "podcast_ep45_20261128_090717.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "The Executive's 'Permission Slip': Navigating Unstated Boundaries and Implicit Authority",
    "date": "2026-11-29T09:12:46.935780",
    "duration_sec": 1260.38,
    "duration_min": 21.01,
    "video_file": "podcast_ep46_20261129_090136.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "The Executive's 'Reverse Ask': Unlocking Hidden Needs Through Strategic Questioning",
    "date": "2026-11-30T10:28:52.362398",
    "duration_sec": 1329.12,
    "duration_min": 22.15,
    "video_file": "podcast_ep47_20261130_101120.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The Executive's 'Frame Shift': Redefining Problems for Breakthrough Solutions",
    "date": "2026-12-01T18:01:19.366069",
    "duration_sec": 1241.76,
    "duration_min": 20.7,
    "video_file": "podcast_ep48_20261201_174616.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
