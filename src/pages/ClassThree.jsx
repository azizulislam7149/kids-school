import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getClassThreeClasses } from '../data/classThreeClasses.js'

const ClassThree = () => (
  <ClassPage title="Class Three">
    <ClassVideoList gradeName="Class 3" loadClasses={getClassThreeClasses} />
  </ClassPage>
)

export default ClassThree
