import Link from 'next/link';
import {Home, UserCog} from 'lucide-react';

export function Header() {
return (
    <>
        {/* This is our new header  */}
        <div className = "sticky top-0"> {/* This is for fixing at the top*/}
            <div className = "flex flex-row justify-between"> {/* This is for spacing*/}
                <div>
                    <span className = "font-bold text-2x1 m1-2">Dashboard</span>
                </div>
                <nav className = "mt-2">
                  <ul className = "flex flex-row">
                    <Link
                        className="flex items-center text-black rounded-lg hover:bg-blue-500 hover:text-white p-1 mr-4"
                        href="/">
                        <Home className="mr-2" size={20}/>
                        <span>Home</span>
                    </Link>
                    <Link
                        className="text-black rounded-lg hover:bg-blue-500 hover:text-white p-1 mr-4"
                        href="/about">
                        <Home className="mr-2" size={20}/>
                        <span>About</span>
                    </Link>
                    <Link className="text-black rounded-lg hover:bg-blue-500 hover:text-white p-1 mr-4" href="/contact">Contact</Link>
                  </ul>
                </nav>
            </div>
        </div>
        {/* End of Header and start of the main div */}
    </>
    );
}

export function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-white text-black py-4 text-center shadow">
      This is the Footer
    </footer>
  );
}