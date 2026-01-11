import { useEffect, useState } from "react";

const useBreakpoint = createBreakpoint({
    mobile: 0,
    tablet: 768,
    desktop: 1024,
  });
  
  export function BreakPoint() {
    const breakpoint = useBreakpoint();
  
    return (
      <div>
        {breakpoint === 'mobile' && <p>Mobile</p>}
        {breakpoint === 'tablet' && <p>Tablet</p>}
        {breakpoint === 'desktop' && <p>Desktop</p>}
      </div>
    );
}

function createBreakpoint(breakpoints) {
    return () => {
        const [breakPoint, setBreakpoint] = useState('mobile');
    
        useEffect(() => {
            const resizeHandler = () => {
                for (const breakpoint in breakpoints) 
                    if (window.innerWidth >= breakpoints[breakpoint]) 
                        setBreakpoint(breakpoint);
            }
            window.addEventListener('resize', resizeHandler);
            return () => window.removeEventListener('resize', resizeHandler);
        }, [breakpoints]);
        return breakPoint;
    };
}