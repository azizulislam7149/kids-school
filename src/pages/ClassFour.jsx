import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getClassFourClasses } from '../data/classFourClasses.js'

const ClassFour = () => (
  <ClassPage title="Class Four">
    <ClassVideoList gradeName="Class 4" loadClasses={getClassFourClasses} />
  </ClassPage>
)

export default ClassFour
