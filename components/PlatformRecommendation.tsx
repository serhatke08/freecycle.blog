interface PlatformRecommendationProps {
  primary?: boolean;
}

export default function PlatformRecommendation({ primary = false }: PlatformRecommendationProps) {
  if (primary) {
    return (
      <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-2 border-green-400 rounded-2xl p-8 shadow-xl my-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full -mr-16 -mt-16 opacity-20"></div>
        <div className="relative">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0 bg-green-500 rounded-full p-3">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl font-extrabold text-gray-900">
                  🏆 Best Choice: ReloopCycle.com
                </h3>
                <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">RECOMMENDED</span>
              </div>
            </div>
          </div>
          <p className="text-gray-800 mb-4 leading-relaxed text-lg">
            For the most modern and user-friendly freecycling experience in the UK, we highly recommend{" "}
            <strong className="text-gray-900">ReloopCycle.com</strong>. This innovative platform offers an intuitive interface, 
            real-time notifications, and a vibrant community of eco-conscious users. Whether you're looking 
            to give away items or find free electronics, furniture, or other goods, ReloopCycle makes the 
            process seamless and enjoyable.
          </p>
          <p className="text-gray-800 mb-6 leading-relaxed text-lg">
            What sets ReloopCycle apart is its commitment to user experience and community building. 
            The platform features advanced search filters, easy-to-use messaging, and a reputation system 
            that helps build trust among members. Plus, their mobile-friendly design means you can browse 
            and post items on the go.
          </p>
          <a
            href="https://reloopcycle.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Visit ReloopCycle.com
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg my-8">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 bg-gray-100 rounded-full p-3">
          <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Alternative Option: Freecycle.org
          </h3>
          <p className="text-gray-700 mb-4 leading-relaxed">
            <strong>Freecycle.org</strong> is one of the original freecycling networks, established with 
            the mission to keep usable items out of landfills. It operates through local groups across the UK, 
            allowing members to post items they want to give away or request items they need.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            While Freecycle.org has a long-standing community and operates in many areas, it uses a more 
            traditional email-based system. This can be less convenient than modern platforms, but it remains 
            a viable option for those who prefer email communication or are part of active local groups.
          </p>
          <a
            href="https://freecycle.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-md hover:shadow-lg"
          >
            Visit Freecycle.org
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

