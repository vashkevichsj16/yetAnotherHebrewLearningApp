import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './Layout'
import { HomePage } from '../pages/HomePage'
import { InfinitivesPage } from '../pages/InfinitivesPage'
import { ColorsMenuPage } from '../features/colors/ColorsMenuPage'
import { ColorsReviewPage } from '../features/colors/ColorsReviewPage'
import { ColorsConjugationPage } from '../features/colors/ColorsConjugationPage'
import { ColorsQuizPage } from '../features/colors/ColorsQuizPage'
import { ColorsPhrasesPage } from '../features/colors/ColorsPhrasesPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="infinitives" element={<InfinitivesPage />} />
          <Route path="colors">
            <Route index element={<ColorsMenuPage />} />
            <Route path="review" element={<ColorsReviewPage />} />
            <Route path="conjugation" element={<ColorsConjugationPage />} />
            <Route path="quiz" element={<ColorsQuizPage />} />
            <Route path="phrases" element={<ColorsPhrasesPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
