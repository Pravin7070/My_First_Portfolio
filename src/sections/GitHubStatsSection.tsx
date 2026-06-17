import React, { useState, useEffect } from 'react';
import { Folder, Users, Star, GitCommit } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface GitHubData {
  public_repos: number;
  followers: number;
  following: number;
  name: string;
  avatar_url: string;
  bio: string;
}

export const GitHubStatsSection: React.FC = () => {
  const username = "Pravin7070";
  const [stats, setStats] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Monitor theme changes to update card styling
  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    };

    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((res) => {
        if (!res.ok) throw new Error("API rate limit or error");
        return res.json();
      })
      .then((data) => {
        setStats({
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
          name: data.name || username,
          avatar_url: data.avatar_url,
          bio: data.bio || "AI Engineer & Full Stack Developer"
        });
        setLoading(false);
      })
      .catch(() => {
        // Fallback mock stats if offline or rate limited
        setStats({
          public_repos: 18,
          followers: 12,
          following: 15,
          name: "Pravin B",
          avatar_url: "https://github.com/Pravin7070.png",
          bio: "Agentic AI Engineer & Full Stack Developer"
        });
        setLoading(false);
      });
  }, []);

  // Theme query parameters for GitHub Readme Stats
  const themeParams = isDarkMode 
    ? "bg_color=0C0C0C&title_color=BBCCD7&icon_color=B600A8&text_color=D7E2EA&border_color=232323&hide_rank=false"
    : "bg_color=FFFFFF&title_color=1E293B&icon_color=7621B0&text_color=4B5563&border_color=E5E7EB&hide_rank=false";

  const activityParams = isDarkMode
    ? "bg_color=0C0C0C&color=B600A8&line=7621B0&point=FFFFFF&area=true&hide_border=true"
    : "bg_color=FFFFFF&color=7621B0&line=B600A8&point=000000&area=true&hide_border=true";

  return (
    <section 
      id="github" 
      className="relative min-h-screen bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] py-20 px-5 sm:px-8 md:px-10 z-20 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="max-w-5xl w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-16">
            GitHub
          </h2>
        </FadeIn>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
          
          {/* Card 1: User Profile Header */}
          <FadeIn delay={0.1} y={30} className="md:col-span-1">
            <div className="bg-[#121212]/80 dark:bg-[#121212]/80 border border-[#232323] hover:border-[#D7E2EA]/30 rounded-[30px] p-6 h-full flex flex-col justify-between transition-all duration-300 light:bg-white light:border-gray-200 light:shadow-sm">
              <div className="flex flex-col items-center text-center">
                <img 
                  src={stats?.avatar_url || "https://github.com/Pravin7070.png"} 
                  alt="Pravin B profile" 
                  className="w-24 h-24 rounded-full border-2 border-purple-500 mb-4 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                />
                <h3 className="font-bold text-xl uppercase text-white dark:text-[#D7E2EA] light:text-neutral-800">
                  {stats?.name || "Pravin B"}
                </h3>
                <a 
                  href={`https://github.com/${username}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-purple-400 font-semibold uppercase tracking-wider mb-3 hover:underline"
                >
                  @{username}
                </a>
                <p className="text-xs text-neutral-400 dark:text-[#D7E2EA]/80 leading-relaxed font-light light:text-neutral-600">
                  {stats?.bio}
                </p>
              </div>

              {/* Mini Stats block */}
              <div className="grid grid-cols-3 gap-2 border-t border-neutral-800 pt-6 mt-6 text-center light:border-gray-100">
                <div>
                  <Folder className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                  <div className="font-black text-sm text-white dark:text-[#D7E2EA] light:text-black">
                    {loading ? "..." : stats?.public_repos}
                  </div>
                  <div className="text-[0.65rem] text-neutral-500 uppercase tracking-wider">Repos</div>
                </div>
                <div>
                  <Users className="w-4 h-4 mx-auto mb-1 text-blue-400" />
                  <div className="font-black text-sm text-white dark:text-[#D7E2EA] light:text-black">
                    {loading ? "..." : stats?.followers}
                  </div>
                  <div className="text-[0.65rem] text-neutral-500 uppercase tracking-wider">Followers</div>
                </div>
                <div>
                  <Star className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                  <div className="font-black text-sm text-white dark:text-[#D7E2EA] light:text-black">
                    {loading ? "15+" : "15+"}
                  </div>
                  <div className="text-[0.65rem] text-neutral-500 uppercase tracking-wider">Stars</div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Readme Stats Card */}
          <FadeIn delay={0.2} y={30} className="md:col-span-2">
            <div className="bg-[#121212]/80 dark:bg-[#121212]/80 border border-[#232323] hover:border-[#D7E2EA]/30 rounded-[30px] p-6 h-full flex items-center justify-center transition-all duration-300 light:bg-white light:border-gray-200 light:shadow-sm">
              <img 
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&${themeParams}`} 
                alt="GitHub Stats Card" 
                className="max-w-full h-auto object-contain select-none"
                draggable="false"
              />
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Card 3: Top Languages Card */}
          <FadeIn delay={0.3} y={30} className="md:col-span-1">
            <div className="bg-[#121212]/80 dark:bg-[#121212]/80 border border-[#232323] hover:border-[#D7E2EA]/30 rounded-[30px] p-6 h-full flex items-center justify-center transition-all duration-300 light:bg-white light:border-gray-200 light:shadow-sm">
              <img 
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&langs_count=5&${themeParams}`} 
                alt="GitHub Top Languages" 
                className="max-w-full h-auto object-contain select-none"
                draggable="false"
              />
            </div>
          </FadeIn>

          {/* Card 4: Contribution Activity Graph */}
          <FadeIn delay={0.4} y={30} className="md:col-span-2">
            <div className="bg-[#121212]/80 dark:bg-[#121212]/80 border border-[#232323] hover:border-[#D7E2EA]/30 rounded-[30px] p-6 h-full flex flex-col justify-between transition-all duration-300 light:bg-white light:border-gray-200 light:shadow-sm">
              <div className="flex items-center gap-3 mb-4 border-b border-neutral-800 pb-3 light:border-gray-100">
                <GitCommit className="w-5 h-5 text-purple-400" />
                <h4 className="font-semibold uppercase tracking-wider text-sm text-neutral-300 dark:text-[#D7E2EA] light:text-neutral-800">
                  Annual Contribution Graph
                </h4>
              </div>
              <div className="flex-grow flex items-center justify-center overflow-x-auto no-scrollbar">
                <img 
                  src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&${activityParams}`} 
                  alt="GitHub Contributions Activity Graph" 
                  className="max-w-full h-auto object-contain select-none min-w-[400px] md:min-w-0"
                  draggable="false"
                />
              </div>
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
};
