import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InpageNavigate from "./InpageNavigate";

function Matchdetail() {
  let { id } = useParams();
  let y = id.split("-");

  let fixeddata = {
    players: {
      "playing XI": [
        {
          id: 9394,
          name: "R Cornwall",
          fullName: "Rahkeem Cornwall",
          nickName: "Cornwall",
          captain: false,
          role: "Batting Allrounder",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm off break",
          teamName: "ABF",
          faceImageId: 182026,
        },
        {
          id: 54287,
          name: "Jewel Andrew",
          fullName: "Jewel Andrew",
          nickName: "Jewel Andrew",
          captain: false,
          role: "WK-Batsman",
          keeper: true,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "",
          teamName: "ABF",
          faceImageId: 182026,
        },
        {
          id: 52428,
          name: "Bevon Jacobs",
          fullName: "Bevon Jacobs",
          nickName: "Bevon Jacobs",
          captain: false,
          role: "Batting Allrounder",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm fast medium",
          teamName: "ABF",
          faceImageId: 182026,
          isOverseas: true,
        },
        {
          id: 544,
          name: "Shakib",
          fullName: "Shakib Al Hasan",
          nickName: "Shakib",
          captain: false,
          role: "Batting Allrounder",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "LEFT",
          bowlingStyle: "Left arm orthodox",
          teamName: "ABF",
          faceImageId: 351919,
          isOverseas: true,
        },
        {
          id: 9785,
          name: "Fabian Allen",
          fullName: "Fabian Allen",
          nickName: "Fabian Allen",
          captain: false,
          role: "Batting Allrounder",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Left arm orthodox",
          teamName: "ABF",
          faceImageId: 170794,
        },
        {
          id: 10408,
          name: "Imad Wasim",
          fullName: "Imad Wasim",
          nickName: "Imad Wasim",
          captain: true,
          role: "Bowling Allrounder",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "LEFT",
          bowlingStyle: "Left arm orthodox",
          teamName: "ABF",
          faceImageId: 170782,
          isOverseas: true,
        },
        {
          id: 11215,
          name: "Odean Smith",
          fullName: "Odean Smith",
          nickName: "Odean Smith",
          captain: false,
          role: "Bowling Allrounder",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm medium",
          teamName: "ABF",
          faceImageId: 244724,
        },
        {
          id: 15817,
          name: "Jayden Seales",
          fullName: "Jayden Seales",
          nickName: "Jayden Seales",
          captain: false,
          role: "Bowler",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "LEFT",
          bowlingStyle: "Right Arm medium",
          teamName: "ABF",
          faceImageId: 537812,
        },
        {
          id: 36501,
          name: "AM Ghazanfar",
          fullName: "AM Ghazanfar",
          nickName: "AM Ghazanfar",
          captain: false,
          role: "Bowler",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm off break",
          teamName: "ABF",
          faceImageId: 581227,
          isOverseas: true,
        },
        {
          id: 11221,
          name: "Obed McCoy",
          fullName: "Obed McCoy",
          nickName: "Obed McCoy",
          captain: false,
          role: "Bowler",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "LEFT",
          bowlingStyle: "Left Arm fast medium",
          teamName: "ABF",
          faceImageId: 244723,
        },
        {
          id: 14811,
          name: "Karima Gore",
          fullName: "Karima Gore",
          nickName: "Karima Gore",
          captain: false,
          role: "Bowler",
          keeper: false,
          substitute: false,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Left arm orthodox",
          teamName: "ABF",
          faceImageId: 182026,
          isOverseas: true,
        },
      ],
      bench: [
        {
          id: 8433,
          name: "Justin Greaves",
          fullName: "Justin Greaves",
          nickName: "Justin Greaves",
          captain: false,
          role: "Batting Allrounder",
          keeper: false,
          substitute: true,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm medium",
          teamName: "ABF",
          faceImageId: 583423,
        },
        {
          id: 15810,
          name: "Joshua James",
          fullName: "Joshua James",
          nickName: "Joshua James",
          captain: false,
          role: "Batting Allrounder",
          keeper: false,
          substitute: true,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm medium",
          teamName: "ABF",
          faceImageId: 182026,
        },
        {
          id: 11289,
          name: "Naveen-ul-Haq",
          fullName: "Naveen-ul-Haq",
          nickName: "Naveen-ul-Haq",
          captain: false,
          role: "Bowler",
          keeper: false,
          substitute: true,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm fast medium",
          teamName: "ABF",
          faceImageId: 352447,
        },
        {
          id: 24006,
          name: "Kevin Wickham",
          fullName: "Kevin Wickham",
          nickName: "Kevin Wickham",
          captain: false,
          role: "Batsman",
          keeper: false,
          substitute: true,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm off break",
          teamName: "ABF",
          faceImageId: 182026,
        },
        {
          id: 11223,
          name: "Shamar Springer",
          fullName: "Shamar Springer",
          nickName: "Shamar Springer",
          captain: false,
          role: "Bowler",
          keeper: false,
          substitute: true,
          teamId: 1978,
          battingStyle: "RIGHT",
          bowlingStyle: "Right Arm fast medium",
          teamName: "ABF",
          faceImageId: 157847,
        },
        {
          id: 12674,
          name: "Amir Jangoo",
          fullName: "Amir Jangoo",
          nickName: "Jangoo",
          captain: false,
          role: "WK-Batsman",
          keeper: false,
          substitute: true,
          teamId: 1978,
          battingStyle: "LEFT",
          bowlingStyle: "",
          teamName: "ABF",
          faceImageId: 182026,
        },
      ],
    },
  };

  const [data1, setData1] = useState({});
  const [data2, setData2] = useState({});
  // if (data["playing XI"]) {
  //   const playingXI = Array.from(data["playing XI"]);
  //   console.log(playingXI[0].teamName);
  // }

  // console.log(data1["playing XI"]?.[0]?.teamName);
  // console.log(data2["playing XI"]?.[0]?.teamName);
  // console.log(data2["playing XI"]?.[0]);
  async function Fetchmatchdetail1() {
    const url = `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${y[0]}/team/${y[1]}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_API_KEY,
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result1 = await response.json();
      setData1(result1.players);
    } catch (error) {
      console.error(error);
    }
  }

  async function Fetchmatchdetail2() {
    const url = `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${y[0]}/team/${y[2]}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_API_KEY,
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result2 = await response.json();
      setData2(result2.players);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    Fetchmatchdetail1();
    Fetchmatchdetail2();
  }, []);

  return (
    <>
      <div className="text-2xl font-bold text-center  m-5">Match detail</div>
      {!data1["playing XI"] || data1["playing XI"].length <= 0 ? (
        <h1>Loading....</h1>
      ) : (
        <InpageNavigate
          teams={[
            data1["playing XI"]?.[0]?.teamName,
            data2["playing XI"]?.[0]?.teamName,
          ]}
        >
          {data1["playing XI"]?.map((data1, i) => (
            <div
              key={i}
              className="bg-white/10 rounded-2xl shadow-md p-4 flex flex-col items-center text-center hover:scale-105 transition duration-300"
            >
              <h1 className="font-bold text-lg text-white">{data1.fullName}</h1>
              <h3 className="text-sm text-gray-300">{data1.role}</h3>
            </div>
          ))}
          {data2["playing XI"]?.map((data2, i) => (
            <div
              key={i}
              className="bg-white/10 rounded-2xl shadow-md p-4 flex flex-col items-center text-center hover:scale-105 transition duration-300"
            >
              <h1 className="font-bold text-lg text-white">{data2.fullName}</h1>
              <h3 className="text-sm text-gray-300">{data2.role}</h3>
            </div>
          ))}
        </InpageNavigate>
      )}
    </>
  );
}

export default Matchdetail;
