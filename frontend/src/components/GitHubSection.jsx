import React from 'react';
import { Github, GitFork, Star, Users } from 'lucide-react';
import { githubStats, socialLinks } from '../mock';
import { Card } from './ui/card';
import { Button } from './ui/button';

const GitHubSection = () => {
  const stats = [
    { icon: Github, label: 'Repositories', value: githubStats.repos },
    { icon: Users, label: 'Followers', value: githubStats.followers },
    { icon: Star, label: 'Contributions', value: githubStats.contributions },
    { icon: GitFork, label: 'Following', value: githubStats.following }
  ];

  const githubLink = socialLinks.find(link => link.name === 'GitHub');
  const linkedinLink = socialLinks.find(link => link.name === 'LinkedIn');

  return (
    <section id="github" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            GitHub & <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">LinkedIn</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* GitHub Stats Card */}
          <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">GitHub Activity</h3>
              <Github className="w-8 h-8 text-gray-900 dark:text-white" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-lg text-center"
                  >
                    <IconComponent className="w-6 h-6 text-cyan-600 dark:text-cyan-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contribution Graph */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Contribution Graph</h4>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 overflow-hidden">
                <img
                  src={githubStats.contributionGraph}
                  alt="GitHub Contributions"
                  className="w-full"
                />
              </div>
            </div>

            {githubLink && (
              <Button
                onClick={() => window.open(githubLink.url, '_blank')}
                className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 text-white"
              >
                <Github className="w-5 h-5 mr-2" />
                View GitHub Profile
              </Button>
            )}
          </Card>

          {/* LinkedIn Card */}
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 border-2 border-blue-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-cyan-400 transition-all duration-300 hover:shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Professional Network</h3>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                Connect with me on LinkedIn to stay updated with my professional journey, projects, and achievements. Let's build something amazing together!
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                  <span>Open to collaboration opportunities</span>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span>Actively seeking new challenges</span>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span>Passionate about technology</span>
                </div>
              </div>
            </div>

            {linkedinLink && (
              <Button
                onClick={() => window.open(linkedinLink.url, '_blank')}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                Connect on LinkedIn
              </Button>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;