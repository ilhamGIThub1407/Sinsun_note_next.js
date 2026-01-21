import HeadLines from "@/components/HeadLines";
import Title from "@/components/Title";
import BreakingNews from "@/components/BreakingNews";
import DetailsNews from "@/components/news/DetailsNews";
import DetailsNewsCol from "@/components/news/DetailsNewsCol";
import DetailsNewsRow from "@/components/news/DetailsNewsRow";
import LatestNews from "@/components/news/LatestNews";
import PopularNews from "@/components/news/PopularNews";
import SimpleNewsCard from "@/components/news/items/SimpleNewsCard";
import NewsCard from "@/components/news/items/NewsCard";
import Footer from "@/components/Footer";
import { base_api_url } from "@/config/config";

const Home = async () => {
  const news_data = await fetch(`${base_api_url}/api/all/news`, {
    next: {
      revalidate: 5,
    },
  });

  const recent_news_data = await fetch(`${base_api_url}/api/recent/news`, {
    next: {
      revalidate: 5,
    },
  });

  const fetched = (await news_data?.json()) || {};
  const news = fetched.news || {};
  
  const recent_fetched = (await recent_news_data?.json()) || {};
  const recent_news = recent_fetched.news || [];

  return (
    <div>
      <main>
        <HeadLines news={news} />
        <BreakingNews />
        <div className="bg-slate-100">
          <div className="px-4 md:px-8 py-8">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-6/12">
                <LatestNews news={news["International Relations"]} />
              </div>
              <div className="w-full lg:w-6/12 mt-5 lg:mt-0">
                <div className="flex w-full flex-col gap-y-3.5 pl-0 lg:pl-2">
                  <Title title="Korean Politics" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(news?.["Korean Politics"] ?? []).slice(0, 4).length >
                    0 ? (
                      (news["Korean Politics"] ?? [])
                        .slice(0, 4)
                        .map((item, i) => (
                          <SimpleNewsCard item={item} key={i} />
                        ))
                    ) : (
                      <div className="col-span-1 sm:col-span-2 text-center text-gray-500 py-8">
                        No news available
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <PopularNews type="Popular news" new={news["K-Culture & Entertainment"]} />
            {/* First DetailsNewsRow */}
            <div className="w-full">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-8/12">
                  <DetailsNewsRow
                    news={news["Sports & Esports Korea"]}
                    category="Sports & Esports Korea"
                    type="details-news"
                  />
                  <DetailsNews
                    news={news["Korean Politics"]}
                    category="Korean Politics"
                  />
                </div>
                <div className="w-full lg:w-4/12">
                  <DetailsNewsCol
                    news={news["Technology & Innovation Korea"]}
                    category="Technology & Innovation Korea"
                  />
                </div>
              </div>
            </div>

            {/* Second DetailsNewsRow */}
            <div className="w-full">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12">
                  <div className="pr-2">
                    <DetailsNewsCol
                      news={news["K-Culture & Entertainment"]}
                      category="K-Culture & Entertainment"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-8/12">
                  <div className="pl-2">
                    <DetailsNewsRow
                      news={news["International Relations"]}
                      category="International Relations"
                      type="details-news"
                    />
                    <DetailsNews
                      news={news["International Relations"]}
                      category="International Relations"
                    />
                  </div>
                </div>
              </div>
            </div>
            {/*  Third DetailsNewsRow */}
            <div className="w-full">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-8/12">
                  <div>
                    <DetailsNewsRow
                      news={news["Health & Society Korea"]}
                      category="Health & Society Korea"
                      type="details-news"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-4/12">
                  <div className="pl-2">
                    <Title title={"Recent News"} />
                    <div className="grid grid-cols-1 gap-y-3.5 mt-4">
                      {recent_news && recent_news.length > 0 ? (
                        recent_news.slice(0, 4).map((item, i) => (
                          <NewsCard item={item} key={item?.id || i} />
                        ))
                      ) : (
                        <div className="text-center text-gray-500 py-4">
                          No recent news available
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
