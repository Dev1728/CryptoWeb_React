import React, { useEffect,useState } from "react";
import { Row, Col, Card, Typography, Select, Avatar } from "antd";
import moment from "moment";
import { useGetCryptoNewsQuery } from "../Services/cryptoNewsAPI.js";
import Loader from "./Loader.jsx";

const { Title, Text } = Typography;
const demoImage =
  "http://coinrevolution.com/wp-content/uploads/2020/06/cryptonews.jpg";

function useDebounced(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const News = ({ simplified }) => {
  
  const [input, setInput] = useState("CRYPTOCURRENCY");

  const topic = useDebounced(input, 500);

  // RTK Query will refetch whenever `topic` or `count` changes
  const { data: cryptoNews, isFetching, isLoading, error } =
    useGetCryptoNewsQuery({
      topic,
      count: simplified ? 6 : 12,
    });

  if (isLoading || isFetching) return <Loader />;
  if (error) return <div>Failed to load news.</div>;

  const articles = cryptoNews?.data ?? [];

  return (
    <Row gutter={[32, 32]}>
      {!simplified && (
        <Col span={24}>
          <Select
            showSearch
            allowClear
            placeholder="Type a topic (e.g. bitcoin, ethereum, ai...)"
            value={input}
            // IMPORTANT: remote search behaviour
            filterOption={false}
            onSearch={(val) => setInput(val)}
            onChange={(val) => setInput(val || "CRYPTOCURRENCY")}
            // optional preset options; typing anything still works
            options={[
              { label: "CRYPTOCURRENCY", value: "CRYPTOCURRENCY" },
              { label: "BITCOIN", value: "BITCOIN" },
              { label: "ETHEREUM", value: "ETHEREUM" },
              { label: "TECHNOLOGY", value: "TECHNOLOGY" },
              { label: "BLOCKCHAIN", value: "BLOCKCHAIN" },
            ]}
            className="select-news"
          />
        </Col>
      )}

      {articles.map((news) => {
        const url = news.link;
        const title = news.title;
        const img = news.photo_url || news.thumbnail_url || demoImage;
        const desc = news.snippet || "";
        const shortDesc = desc.length > 100 ? `${desc.slice(0, 100)}…` : desc;

        return (
          <Col xs={24} sm={12} lg={8} key={news.article_id}>
            <Card hoverable className="news-card">
              <a href={url} target="_blank" rel="noreferrer">
                <div className="news-image-container">
                  <Title className="news-title" level={4}>
                    {title}
                  </Title>
                  <img className="news-img" src={img} alt="news" />
                </div>
                <p>{shortDesc}</p>
                <div className="provider-container" style={{ marginTop: 8 }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <Avatar src={news.source_favicon_url} />
                    <Text className="provider-name" style={{ marginLeft: 8 }}>
                      {news.source_name}
                    </Text>
                  </div>
                  <Text type="secondary">
                    {news?.published_datetime_utc
                      ? moment
                          .utc(news.published_datetime_utc)
                          .local()
                          .fromNow()
                      : "—"}
                  </Text>
                </div>
              </a>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
};

export default News;
