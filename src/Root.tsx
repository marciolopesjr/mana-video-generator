import "./index.css";
import { Composition } from "remotion";
import { Video01 } from "./compositions/Video01";
import { Video02 } from "./compositions/Video02";
import { Video03 } from "./compositions/Video03";
import { Video04 } from "./compositions/Video04";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Video01"
        component={Video01}
        durationInFrames={1035}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Video02"
        component={Video02}
        durationInFrames={1605}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Video03"
        component={Video03}
        durationInFrames={840}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Video04"
        component={Video04}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
