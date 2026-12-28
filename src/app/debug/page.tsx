import type {Metadata} from "next";
import HomePage from "../HomePage";

export const metadata:Metadata={title:"Debug",robots:{index:false}};

// The homepage plus a switcher for comparing the hero boards.
export default function Page(){
 return <HomePage debug/>
}
