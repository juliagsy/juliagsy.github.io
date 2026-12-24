import '@/globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { ThemeProvider } from 'next-themes';
import {
    faAward, faBriefcase, faBuildingColumns, faC, faCalendarDays, faChevronLeft, faChevronRight, faEnvelope,
    faEnvelopeOpenText, faLocationDot, faMoon, faNewspaper, faPenNib, faSun, faTags, faUserGroup,
} from '@fortawesome/free-solid-svg-icons';
import {
    faBuilding, faFile,
} from '@fortawesome/free-regular-svg-icons';
import {
    faApple, faAws, faDocker, faGit, faGithub, faGithubAlt, faGolang, faGoogle, faJava, faJs,
    faLinkedinIn, faLinux, faMicrosoft, faNode, faPython, faReact, faUbuntu, faWindows,
} from '@fortawesome/free-brands-svg-icons';
import Head from 'next/head';
import data from "@/components/data.json";
import NavBar from '@/components/bar/nav';
import Footer from '@/components/bar/footer';

const { library } = require('@fortawesome/fontawesome-svg-core');

library.add(
    faAward, faBriefcase, faBuildingColumns, faC, faCalendarDays, faChevronLeft, faChevronRight, faEnvelope,
    faEnvelopeOpenText, faLocationDot, faMoon, faNewspaper, faPenNib, faSun, faTags, faUserGroup, faBuilding, faFile,
    faApple, faAws, faDocker, faGit, faGithub, faGithubAlt, faGolang, faGoogle, faJava, faJs,
    faLinkedinIn, faLinux, faMicrosoft, faNode, faPython, faReact, faUbuntu, faWindows,
);

export default function MyApp({ Component, pageProps }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <div>
                <Head>
                    <title>{data.name}</title>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                </Head>
                <NavBar />
                <Component {...pageProps} />
                <Footer />
            </div>
        </ThemeProvider>
    );
}
