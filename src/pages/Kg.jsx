import ClassPage from '../components/ClassPage.jsx'
import ClassVideoList from '../components/ClassVideoList.jsx'
import { getKgClasses } from '../data/kgClasses.js'

const Kg = () => (
  <ClassPage title="KG">
    <ClassVideoList gradeName="KG" loadClasses={getKgClasses} />
  </ClassPage>
)

export default Kg
