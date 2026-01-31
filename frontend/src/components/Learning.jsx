import React from 'react';
import { Brain, Server, Cloud, Layers } from 'lucide-react';
import { currentlyLearning } from '../mock';
import { Card } from './ui/card';
import { Progress } from './ui/progress';

const iconMap = {
  Brain,
  Server,
  Cloud,
  Layers
};

const Learning = () => {
  return (
    <section id="learning" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Currently <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Learning</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Continuously expanding my skillset with cutting-edge technologies
          </p>
        </div>

        {/* Learning Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {currentlyLearning.map((item) => {
            const IconComponent = iconMap[item.icon];
            return (
              <Card
                key={item.id}
                className="p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
              >
                {/* Icon and Title */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {item.description}
                </p>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300 font-medium">Progress</span>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold">{item.progress}%</span>
                  </div>
                  <Progress value={item.progress} className="h-2" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Learning;