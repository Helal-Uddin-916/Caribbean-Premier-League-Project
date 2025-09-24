import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [matchesData, setMatchesdata] = useState([]);

  let data = {
    matchDetails: [
      {
        matchDetailsMap: {
          key: "Fri, 15 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116615,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "1st Match",
                matchFormat: "T20",
                startDate: "1755212400000",
                endDate: "1755225000000",
                state: "Complete",
                status: "St Kitts and Nevis Patriots won by 6 wkts",
                team1: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                team2: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                venueInfo: {
                  id: 96,
                  ground: "Warner Park",
                  city: "Basseterre, St Kitts",
                  timezone: "-04:00",
                },
                currBatTeamId: 302,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 121,
                    wickets: 10,
                    overs: 17.1,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 125,
                    wickets: 4,
                    overs: 15,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        adDetail: {
          name: "native_news_index_random_1",
          layout: "native_large",
          position: 1,
        },
      },
      {
        matchDetailsMap: {
          key: "Sat, 16 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116624,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "2nd Match",
                matchFormat: "T20",
                startDate: "1755298800000",
                endDate: "1755311400000",
                state: "Complete",
                status: "Guyana Amazon Warriors won by 5 wkts",
                team1: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                team2: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                venueInfo: {
                  id: 96,
                  ground: "Warner Park",
                  city: "Basseterre, St Kitts",
                  timezone: "-04:00",
                },
                currBatTeamId: 159,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 153,
                    wickets: 8,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 154,
                    wickets: 5,
                    overs: 17.2,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sun, 17 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116630,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "3rd Match",
                matchFormat: "T20",
                startDate: "1755385200000",
                endDate: "1755397800000",
                state: "Complete",
                status: "Antigua and Barbuda Falcons won by 6 wkts",
                team1: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                team2: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                venueInfo: {
                  id: 109,
                  ground: "Sir Vivian Richards Stadium",
                  city: "North Sound, Antigua",
                  timezone: "-04:00",
                },
                currBatTeamId: 1978,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 151,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 152,
                    wickets: 4,
                    overs: 19.4,
                  },
                },
              },
            },
            {
              matchInfo: {
                matchId: 116639,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "4th Match",
                matchFormat: "T20",
                startDate: "1755442800000",
                endDate: "1755455400000",
                state: "Complete",
                status: "Trinbago Knight Riders won by 12 runs",
                team1: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                team2: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                venueInfo: {
                  id: 96,
                  ground: "Warner Park",
                  city: "Basseterre, St Kitts",
                  timezone: "-04:00",
                },
                currBatTeamId: 271,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 231,
                    wickets: 5,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 219,
                    wickets: 7,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Mon, 18 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116648,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "5th Match",
                matchFormat: "T20",
                startDate: "1755471600000",
                endDate: "1755484200000",
                state: "Abandon",
                status: "Match abandoned due to wet outfield (with toss)",
                team1: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                team2: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                venueInfo: {
                  id: 109,
                  ground: "Sir Vivian Richards Stadium",
                  city: "North Sound, Antigua",
                  timezone: "-04:00",
                },
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        adDetail: {
          name: "native_news_index_random_2",
          layout: "native_large",
          position: 4,
        },
      },
      {
        matchDetailsMap: {
          key: "Wed, 20 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116657,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "6th Match",
                matchFormat: "T20",
                startDate: "1755644400000",
                endDate: "1755657000000",
                state: "Complete",
                status: "Saint Lucia Kings won by 3 runs",
                team1: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                team2: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                venueInfo: {
                  id: 96,
                  ground: "Warner Park",
                  city: "Basseterre, St Kitts",
                  timezone: "-04:00",
                },
                currBatTeamId: 263,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 200,
                    wickets: 8,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 197,
                    wickets: 6,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Thu, 21 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116660,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "7th Match",
                matchFormat: "T20",
                startDate: "1755730800000",
                endDate: "1755743400000",
                state: "Complete",
                status: "Antigua and Barbuda Falcons won by 8 runs",
                team1: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                team2: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                venueInfo: {
                  id: 109,
                  ground: "Sir Vivian Richards Stadium",
                  city: "North Sound, Antigua",
                  timezone: "-04:00",
                },
                currBatTeamId: 1978,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 167,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 159,
                    wickets: 6,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Fri, 22 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116666,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "8th Match",
                matchFormat: "T20",
                startDate: "1755817200000",
                endDate: "1755829800000",
                state: "Complete",
                status: "St Kitts and Nevis Patriots won by 12 runs",
                team1: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                team2: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                venueInfo: {
                  id: 96,
                  ground: "Warner Park",
                  city: "Basseterre, St Kitts",
                  timezone: "-04:00",
                },
                currBatTeamId: 302,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 174,
                    wickets: 8,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 162,
                    wickets: 10,
                    overs: 18.2,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sat, 23 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116669,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "9th Match",
                matchFormat: "T20",
                startDate: "1755903600000",
                endDate: "1755916200000",
                state: "Complete",
                status: "Guyana Amazon Warriors won by 83 runs",
                team1: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                team2: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                venueInfo: {
                  id: 109,
                  ground: "Sir Vivian Richards Stadium",
                  city: "North Sound, Antigua",
                  timezone: "-04:00",
                },
                currBatTeamId: 159,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 211,
                    wickets: 3,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 128,
                    wickets: 10,
                    overs: 15.2,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sun, 24 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116678,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "10th Match",
                matchFormat: "T20",
                startDate: "1755990000000",
                endDate: "1756002600000",
                state: "Complete",
                status: "Trinbago Knight Riders won by 18 runs",
                team1: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                team2: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                venueInfo: {
                  id: 59,
                  ground: "Daren Sammy National Cricket Stadium",
                  city: "Gros Islet, St Lucia",
                  timezone: "-04:00",
                },
                currBatTeamId: 271,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 183,
                    wickets: 7,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 165,
                    wickets: 6,
                    overs: 20,
                  },
                },
              },
            },
            {
              matchInfo: {
                matchId: 116684,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "11th Match",
                matchFormat: "T20",
                startDate: "1756047600000",
                endDate: "1756060200000",
                state: "Complete",
                status: "Antigua and Barbuda Falcons won by 7 wkts",
                team1: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                team2: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                venueInfo: {
                  id: 109,
                  ground: "Sir Vivian Richards Stadium",
                  city: "North Sound, Antigua",
                  timezone: "-04:00",
                },
                currBatTeamId: 1978,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 133,
                    wickets: 9,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 137,
                    wickets: 3,
                    overs: 19.4,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Mon, 25 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116687,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "12th Match",
                matchFormat: "T20",
                startDate: "1756076400000",
                endDate: "1756089000000",
                state: "Abandon",
                status:
                  "Match abandoned without a ball being bowled (with toss)",
                team1: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                team2: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                venueInfo: {
                  id: 59,
                  ground: "Daren Sammy National Cricket Stadium",
                  city: "Gros Islet, St Lucia",
                  timezone: "-04:00",
                },
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Wed, 27 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116693,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "13th Match",
                matchFormat: "T20",
                startDate: "1756249200000",
                endDate: "1756261800000",
                state: "Complete",
                status: "Saint Lucia Kings won by 4 wkts",
                team1: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                team2: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                venueInfo: {
                  id: 59,
                  ground: "Daren Sammy National Cricket Stadium",
                  city: "Gros Islet, St Lucia",
                  timezone: "-04:00",
                },
                currBatTeamId: 263,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 202,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 203,
                    wickets: 6,
                    overs: 18.1,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Thu, 28 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116696,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "14th Match",
                matchFormat: "T20",
                startDate: "1756335600000",
                endDate: "1756348200000",
                state: "Complete",
                status: "Trinbago Knight Riders won by 8 wkts",
                team1: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                team2: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                venueInfo: {
                  id: 500,
                  ground: "Brian Lara Stadium",
                  city: "Tarouba, Trinidad",
                  timezone: "-04:00",
                },
                currBatTeamId: 271,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 146,
                    wickets: 7,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 152,
                    wickets: 2,
                    overs: 18.4,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Fri, 29 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116702,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "15th Match",
                matchFormat: "T20",
                startDate: "1756422000000",
                endDate: "1756434600000",
                state: "Complete",
                status: "Saint Lucia Kings won by 7 wkts",
                team1: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                team2: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                venueInfo: {
                  id: 59,
                  ground: "Daren Sammy National Cricket Stadium",
                  city: "Gros Islet, St Lucia",
                  timezone: "-04:00",
                },
                currBatTeamId: 263,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 177,
                    wickets: 3,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 180,
                    wickets: 3,
                    overs: 17,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sat, 30 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116705,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "16th Match",
                matchFormat: "T20",
                startDate: "1756512000000",
                endDate: "1756524600000",
                state: "Complete",
                status: "Trinbago Knight Riders won by 7 wkts",
                team1: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                team2: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                venueInfo: {
                  id: 500,
                  ground: "Brian Lara Stadium",
                  city: "Tarouba, Trinidad",
                  timezone: "-04:00",
                },
                currBatTeamId: 271,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 178,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 179,
                    wickets: 3,
                    overs: 17.5,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sun, 31 Aug 2025",
          match: [
            {
              matchInfo: {
                matchId: 116711,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "17th Match",
                matchFormat: "T20",
                startDate: "1756594800000",
                endDate: "1756607400000",
                state: "Complete",
                status: "Trinbago Knight Riders won by 6 wkts",
                team1: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                team2: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                venueInfo: {
                  id: 500,
                  ground: "Brian Lara Stadium",
                  city: "Tarouba, Trinidad",
                  timezone: "-04:00",
                },
                currBatTeamId: 271,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 163,
                    wickets: 9,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 169,
                    wickets: 4,
                    overs: 17.2,
                  },
                },
              },
            },
            {
              matchInfo: {
                matchId: 116720,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "18th Match",
                matchFormat: "T20",
                startDate: "1756652400000",
                endDate: "1756665000000",
                state: "Complete",
                status: "Saint Lucia Kings won by 6 wkts",
                team1: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                team2: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                venueInfo: {
                  id: 59,
                  ground: "Daren Sammy National Cricket Stadium",
                  city: "Gros Islet, St Lucia",
                  timezone: "-04:00",
                },
                currBatTeamId: 263,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 204,
                    wickets: 4,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 206,
                    wickets: 4,
                    overs: 17.5,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Mon, 01 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116729,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "19th Match",
                matchFormat: "T20",
                startDate: "1756738800000",
                endDate: "1756751400000",
                state: "Complete",
                status: "Trinbago Knight Riders won by 12 runs",
                team1: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                team2: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                venueInfo: {
                  id: 500,
                  ground: "Brian Lara Stadium",
                  city: "Tarouba, Trinidad",
                  timezone: "-04:00",
                },
                currBatTeamId: 271,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 179,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 167,
                    wickets: 6,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Thu, 04 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116738,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "20th Match",
                matchFormat: "T20",
                startDate: "1756940400000",
                endDate: "1756953000000",
                state: "Complete",
                status: "Saint Lucia Kings won by 7 wkts",
                team1: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                team2: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                venueInfo: {
                  id: 500,
                  ground: "Brian Lara Stadium",
                  city: "Tarouba, Trinidad",
                  timezone: "-04:00",
                },
                currBatTeamId: 263,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 109,
                    wickets: 10,
                    overs: 18.1,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 112,
                    wickets: 3,
                    overs: 11.1,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Fri, 05 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116741,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "21st Match",
                matchFormat: "T20",
                startDate: "1757026800000",
                endDate: "1757039400000",
                state: "Complete",
                status: "Guyana Amazon Warriors won by 4 wkts",
                team1: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                team2: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                venueInfo: {
                  id: 55,
                  ground: "Kensington Oval",
                  city: "Bridgetown, Barbados",
                  timezone: "-04:00",
                },
                currBatTeamId: 159,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 165,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 170,
                    wickets: 6,
                    overs: 19.4,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sat, 06 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116750,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "22nd Match",
                matchFormat: "T20",
                startDate: "1757113200000",
                endDate: "1757125800000",
                state: "Complete",
                status: "Antigua and Barbuda Falcons won by 4 wkts",
                team1: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                team2: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                venueInfo: {
                  id: 55,
                  ground: "Kensington Oval",
                  city: "Bridgetown, Barbados",
                  timezone: "-04:00",
                },
                currBatTeamId: 1978,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 187,
                    wickets: 4,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 188,
                    wickets: 6,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sun, 07 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116759,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "23rd Match",
                matchFormat: "T20",
                startDate: "1757199600000",
                endDate: "1757212200000",
                state: "Complete",
                status: "Guyana Amazon Warriors won by 3 wkts",
                team1: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                team2: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                currBatTeamId: 159,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 167,
                    wickets: 5,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 168,
                    wickets: 7,
                    overs: 19.5,
                  },
                },
              },
            },
            {
              matchInfo: {
                matchId: 116765,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "24th Match",
                matchFormat: "T20",
                startDate: "1757257200000",
                endDate: "1757269800000",
                state: "Complete",
                status: "Barbados Royals won by 27 runs",
                team1: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                team2: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                venueInfo: {
                  id: 55,
                  ground: "Kensington Oval",
                  city: "Bridgetown, Barbados",
                  timezone: "-04:00",
                },
                currBatTeamId: 262,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 191,
                    wickets: 5,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 164,
                    wickets: 9,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Mon, 08 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116774,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "25th Match",
                matchFormat: "T20",
                startDate: "1757289600000",
                endDate: "1757302200000",
                state: "Complete",
                status: "St Kitts and Nevis Patriots won by 5 runs",
                team1: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                team2: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                currBatTeamId: 302,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 149,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 144,
                    wickets: 8,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Thu, 11 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116783,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "26th Match",
                matchFormat: "T20",
                startDate: "1757545200000",
                endDate: "1757557800000",
                state: "Complete",
                status: "Antigua and Barbuda Falcons won by 4 wkts",
                team1: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                team2: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                currBatTeamId: 1978,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 99,
                    wickets: 10,
                    overs: 18.1,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 103,
                    wickets: 6,
                    overs: 19.1,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Fri, 12 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116786,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "27th Match",
                matchFormat: "T20",
                startDate: "1757631600000",
                endDate: "1757644200000",
                state: "Complete",
                status: "St Kitts and Nevis Patriots won by 1 run",
                team1: {
                  teamId: 302,
                  teamName: "St Kitts and Nevis Patriots",
                  teamSName: "SNP",
                  imageId: 172351,
                },
                team2: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                venueInfo: {
                  id: 55,
                  ground: "Kensington Oval",
                  city: "Bridgetown, Barbados",
                  timezone: "-04:00",
                },
                currBatTeamId: 302,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 150,
                    wickets: 7,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 149,
                    wickets: 7,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sat, 13 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116795,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "28th Match",
                matchFormat: "T20",
                startDate: "1757718000000",
                endDate: "1757730600000",
                state: "Complete",
                status: "Barbados Royals won by 7 wkts",
                team1: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                team2: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                venueInfo: {
                  id: 55,
                  ground: "Kensington Oval",
                  city: "Bridgetown, Barbados",
                  timezone: "-04:00",
                },
                currBatTeamId: 262,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 166,
                    wickets: 8,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 172,
                    wickets: 3,
                    overs: 19,
                  },
                },
              },
            },
            {
              matchInfo: {
                matchId: 116801,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "29th Match",
                matchFormat: "T20",
                startDate: "1757775600000",
                endDate: "1757788200000",
                state: "Complete",
                status: "Guyana Amazon Warriors won by 2 wkts",
                team1: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                team2: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                currBatTeamId: 159,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 185,
                    wickets: 4,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 188,
                    wickets: 8,
                    overs: 20,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Mon, 15 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116810,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "30th Match",
                matchFormat: "T20",
                startDate: "1757890800000",
                endDate: "1757903400000",
                state: "Complete",
                status: "Guyana Amazon Warriors won by 64 runs",
                team1: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                team2: {
                  teamId: 262,
                  teamName: "Barbados Royals",
                  teamSName: "BR",
                  imageId: 210485,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                currBatTeamId: 159,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 189,
                    wickets: 6,
                    overs: 20,
                  },
                },
                team2Score: {
                  inngs1: {
                    inningsId: 2,
                    runs: 125,
                    wickets: 10,
                    overs: 18.2,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Wed, 17 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116813,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "Eliminator",
                matchFormat: "T20",
                startDate: "1758067200000",
                endDate: "1758079800000",
                state: "In Progress",
                status: "Trinbago Knight Riders opt to bowl",
                team1: {
                  teamId: 1978,
                  teamName: "Antigua and Barbuda Falcons",
                  teamSName: "ABF",
                  imageId: 507236,
                },
                team2: {
                  teamId: 271,
                  teamName: "Trinbago Knight Riders",
                  teamSName: "TKR",
                  imageId: 172325,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                currBatTeamId: 1978,
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
              matchScore: {
                team1Score: {
                  inngs1: {
                    inningsId: 1,
                    runs: 62,
                    wickets: 1,
                    overs: 9.4,
                  },
                },
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Thu, 18 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116819,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "Qualifier 1",
                matchFormat: "T20",
                startDate: "1758153600000",
                endDate: "1758166200000",
                state: "Upcoming",
                status: "Match starts at Sep 18, 00:00 GMT",
                team1: {
                  teamId: 263,
                  teamName: "Saint Lucia Kings",
                  teamSName: "SLK",
                  imageId: 172316,
                },
                team2: {
                  teamId: 159,
                  teamName: "Guyana Amazon Warriors",
                  teamSName: "GAW",
                  imageId: 172227,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Sat, 20 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116822,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "Qualifier 2",
                matchFormat: "T20",
                startDate: "1758326400000",
                endDate: "1758339000000",
                state: "Upcoming",
                status: "Match starts at Sep 19, 00:00 GMT",
                team1: {
                  teamId: 106,
                  teamName: "TBC",
                  teamSName: "TBC",
                  imageId: 172198,
                },
                team2: {
                  teamId: 106,
                  teamName: "TBC",
                  teamSName: "TBC",
                  imageId: 172198,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
            },
          ],
          seriesId: 9575,
        },
      },
      {
        matchDetailsMap: {
          key: "Mon, 22 Sep 2025",
          match: [
            {
              matchInfo: {
                matchId: 116828,
                seriesId: 9575,
                seriesName: "Caribbean Premier League 2025",
                matchDesc: "Final",
                matchFormat: "T20",
                startDate: "1758499200000",
                endDate: "1758511800000",
                state: "Upcoming",
                status: "Match starts at Sep 21, 00:00 GMT",
                team1: {
                  teamId: 106,
                  teamName: "TBC",
                  teamSName: "TBC",
                  imageId: 172198,
                },
                team2: {
                  teamId: 106,
                  teamName: "TBC",
                  teamSName: "TBC",
                  imageId: 172198,
                },
                venueInfo: {
                  id: 110,
                  ground: "Providence Stadium",
                  city: "Guyana",
                  timezone: "-04:00",
                },
                seriesStartDt: "1755129600000",
                seriesEndDt: "1758585600000",
                isTimeAnnounced: true,
              },
            },
          ],
          seriesId: 9575,
        },
      },
    ],
    landingPosition: 57,
    appIndex: {
      seoTitle:
        "Caribbean Premier League 2025 live scores, schedule and results - Cricbuzz | Cricbuzz.com",
      webURL: "www.cricbuzz.com/cricket-series/",
    },
  };

  async function fetchapidata() {
    const url = "https://cricbuzz-cricket.p.rapidapi.com/series/v1/9575";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_API_KEY,
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      let filterdata = result.matchDetails.filter(
        (singleMatch) => singleMatch["matchDetailsMap"]
      );
      setMatchesdata(filterdata);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchapidata();
  }, []);

  return (
    <div className="flex flex-wrap w-full">
      {matchesData.map(({ matchDetailsMap: { match, key: date } }, i) =>
        match.map(
          ({
            matchInfo: {
              team1: {
                teamSName: team1name,
                teamId: team1id,
                imageId: team1image,
                teamName: team1Longname,
              },
              team2: {
                teamSName: team2name,
                teamId: team2id,
                imageId: team2image,
                teamName: team2Longname,
              },
              status,
              matchId,
              matchDesc,
              state,
              matchFormat,
            },
            matchScore,
          }) => (
            <Link
              to={`/matchdetail/${matchId}-${team1id}-${team2id}`}
              className="w-[50%] h-[150px]"
            >
              <h1>
                {/* {team1name} Vs {teamSName} {date} - {status} */}
                <div className="bg-gray-700 border p-3 flex flex-col gap-4">
                  <div className="flex justify-between">
                    <p>{matchDesc}</p>
                    <p>{date.split(" 2025")[0]}</p>
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <div className="flex gap-6">
                        <img
                          className="w-4 object-contain"
                          src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267650/iplTeamLogo/${team1image}`}
                          alt=""
                        />
                        <p>{team1name}</p>
                      </div>

                      {matchScore?.team1Score ? (
                        <p>
                          {matchScore?.team1Score?.inngs1?.runs}/
                          {matchScore?.team1Score?.inngs1?.wickets} (
                          {matchScore?.team1Score?.inngs1?.overs})
                        </p>
                      ) : (
                        ""
                      )}
                    </div>
                    <div className="flex justify-between">
                      <div className="flex gap-6">
                        <img
                          className="w-4 object-contain"
                          src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267650/iplTeamLogo/${team1image}`}
                          alt=""
                        />
                        <p>{team2name}</p>
                      </div>
                      {matchScore?.team2Score ? (
                        <p>
                          {matchScore?.team2Score?.inngs1?.runs}/
                          {matchScore?.team2Score?.inngs1?.wickets} (
                          {matchScore?.team2Score?.inngs1?.overs})
                        </p>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                  <p className="text-sm">
                    {state === "Complete"
                      ? status.split(" won")[0] === team1Longname
                        ? team1name + " won " + status.split("won ")[1]
                        : team2name + " won " + status.split("won ")[1]
                      : status}
                  </p>
                </div>
              </h1>
            </Link>
          )
        )
      )}
    </div>
  );
}

export default Home;
