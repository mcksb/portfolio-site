import { Typewriter } from 'app/components/common/Typewriter';
import { contentfulTypewriter } from "./util/contentful/client";
import { VscCircleSmallFilled } from 'react-icons/vsc';
import { VscChevronRight } from "react-icons/vsc";
import Scroller from './components/common/Scroller';

export default async function Page() {
    const phrases = await contentfulTypewriter('homepage');
    
    return (
        <>
            <div className="flex items-center gap-4">
              <p className="text-primary-300">
                AVAILABLE FOR WORK
              </p>
            </div>
            
            <div className="text-slate-900 dark:text-slate-100 text-[18px] sm:text-[28px] font-[400] font-[400] min-h-16 sm:min-h-24 py-4 mb-40">
              <h1>
                Junior developer,
              </h1>
              <h1 className="flex items-center gap-1">
                <VscChevronRight className="text-slate-600" />
                <Typewriter
                  phrases={phrases}
                  />
              </h1>
            </div>

            <Scroller />
        </>
    )
}