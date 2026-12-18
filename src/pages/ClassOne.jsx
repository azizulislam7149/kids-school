import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getClassOneClasses } from '../data/classOneClasses.js'

const ClassOne = () => (
  <ClassPage title="Class One">
    <ClassVideoList gradeName="Class 1" loadClasses={getClassOneClasses} />
  </ClassPage>
)

export default ClassOne
