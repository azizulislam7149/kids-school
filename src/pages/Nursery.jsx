import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getNurseryClasses } from '../data/nurseryClasses.js'

const Nursery = () => (
  <ClassPage title="Nursery">
    <ClassVideoList gradeName="Nursery" loadClasses={getNurseryClasses} />
  </ClassPage>
)

export default Nursery
