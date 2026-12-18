import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getClassTwoClasses } from '../data/classTwoClasses.js'

const ClassTwo = () => (
  <ClassPage title="Class Two">
    <ClassVideoList gradeName="Class 2" loadClasses={getClassTwoClasses} />
  </ClassPage>
)

export default ClassTwo
