import { faker } from '@faker-js/faker';
import FeaturedArticles from './FeatureArticles';
import "./FeatureArticles.css";



function FeaturedArticleList() {
    return(
        <div class="featured-articles">
            <h2 class="heading" style={{}}>Featured Articles</h2>
            <div class="article-list">
                <FeaturedArticles
                    image={faker.image.avatar()}
                    articlename={faker.lorem.words(3)}
                    articledescription={faker.lorem.sentence()}
                    author={faker.person.fullName()}
                    rating={faker.number.int({ min: 1, max: 5 })}
                />
                <FeaturedArticles
                    image={faker.image.avatar()}
                    articlename={faker.lorem.words(3)}
                    articledescription={faker.lorem.sentence()}
                    author={faker.person.fullName()}
                    rating={faker.number.int({ min: 1, max: 5 })}
                />
                <FeaturedArticles
                    image={faker.image.avatar()}
                    articlename={faker.lorem.words(3)}
                    articledescription={faker.lorem.sentence()}
                    author={faker.person.fullName()}
                    rating={faker.number.int({ min: 1, max: 5 })}
                />
            </div>
        </div>
    )
}
export default FeaturedArticleList;