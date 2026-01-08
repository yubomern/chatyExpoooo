import React, { useEffect } from "react";
import { View } from "react-native";
import JitsiMeet from "react-native-jitsi-meet";

export default function VideoCall() {
  useEffect(() => {
    setTimeout(() => {
      JitsiMeet.call("https://meet.jit.si/crecheRoom1234");
    }, 1000);
  }, []);

  return <View style={{ flex: 1, backgroundColor: "black" }} />;
}
