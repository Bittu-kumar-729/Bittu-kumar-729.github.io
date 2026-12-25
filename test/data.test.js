import test from 'node:test'
import assert from 'node:assert/strict'
import { github, projects, filters, filterProjects, skills } from '../src/data.js'

test('default view shows all projects', () => {
  assert.equal(filterProjects('All').length, 4)
})
test('each filter includes only matching projects', () => {
  for (const filter of filters.slice(1)) {
    const result = filterProjects(filter)
    assert.ok(result.length > 0)
    assert.ok(result.every(project => project.category === filter))
  }
})
test('projects have unique ids and public GitHub source links', () => {
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length)
  for (const project of projects) {
    assert.ok(project.url.startsWith(github + '/'))
    assert.ok(project.technologies.length)
    assert.ok(project.description.length)
  }
})
test('skill groups are nonempty', () => {
  assert.ok(skills.every(group => group.items.length > 0))
})
