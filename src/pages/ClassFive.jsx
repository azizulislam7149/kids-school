import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getClassFiveClasses } from '../data/classFiveClasses.js'

const ClassFive = () => (
  <ClassPage title="Class Five">
    <ClassVideoList gradeName="Class 5" loadClasses={getClassFiveClasses} />
  </ClassPage>
)

export default ClassFive
