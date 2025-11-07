import { faker } from '@faker-js/faker';
import FeaturedTutorials from './FeatureTutorial.jsx';
import "./FeatureTutorial.css";



function FeaturedTutorialList() {
    return(
        <div className="featured-tutorials">
            <h2 className="heading" style={{}}>Featured Tutorials</h2>
            <div className="tutorial-list">
                <FeaturedTutorials
                    image={faker.image.avatar()}
                    tutorname={faker.lorem.words(3)}
                    tutorialdescription={faker.lorem.sentence()}
                    username={faker.person.fullName()}
                    rating={faker.number.int({ min: 1, max: 5 })}
                />
                <FeaturedTutorials
                    image={faker.image.avatar()}
                    tutorname={faker.lorem.words(3)}
                    tutorialdescription={faker.lorem.sentence()}
                    username={faker.person.fullName()}
                    rating={faker.number.int({ min: 1, max: 5 })}
                />
                <FeaturedTutorials
                    image={faker.image.avatar()}
                    tutorname={faker.lorem.words(3)}
                    tutorialdescription={faker.lorem.sentence()}
                    username={faker.person.fullName()}
                    rating={faker.number.int({ min: 1, max: 5 })}
                />
            </div>
        </div>
    )
}
export default FeaturedTutorialList;