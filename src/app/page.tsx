'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    pet_name: '',
    species: 'Dog',
    breed: '',
    age: '',
    weight: '',
    sex: 'Male',
    description: '',
    microchip: '',
    owner_name: '',
    emergency_contact: '',
    vet_info: '',
    insurance: '',
    feeding: '',
    food: '',
    medications: '',
    conditions: '',
    behavior: '',
    toys: '',
    grooming: '',
    exercise: '',
    commands: '',
    sleep: '',
    special: '',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white font-sans">
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-sm font-bold">🐾</div>
          <div>
            <h1 className="text-lg font-semibold text-white">Pet Care Instruction Generator</h1>
            <p className="text-xs text-purple-400/80">Generate comprehensive pet care guides with AI</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Pet Information</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Pet Name</label>
                  <input name="pet_name" value={form.pet_name} onChange={handleChange} required placeholder="Luna" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Species</label>
                  <select name="species" value={form.species} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors">
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Bird</option>
                    <option>Rabbit</option>
                    <option>Hamster</option>
                    <option>Guinea Pig</option>
                    <option>Reptile</option>
                    <option>Fish</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Breed</label>
                  <input name="breed" value={form.breed} onChange={handleChange} placeholder="Golden Retriever" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Sex</label>
                  <select name="sex" value={form.sex} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Neutered Male</option>
                    <option>Spayed Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Age</label>
                  <input name="age" value={form.age} onChange={handleChange} placeholder="3 years old" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Weight</label>
                  <input name="weight" value={form.weight} onChange={handleChange} placeholder="65 lbs" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Color/Markings</label>
                <input name="description" value={form.description} onChange={handleChange} placeholder="Cream-colored with light brown ears" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Microchip ID</label>
                  <input name="microchip" value={form.microchip} onChange={handleChange} placeholder="985112003456789" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Pet Insurance</label>
                  <input name="insurance" value={form.insurance} onChange={handleChange} placeholder="Nationwide #POL-12345" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Owner & Emergency</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Owner Name</label>
                  <input name="owner_name" value={form.owner_name} onChange={handleChange} required placeholder="Sarah Kim" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Emergency Contact</label>
                  <input name="emergency_contact" value={form.emergency_contact} onChange={handleChange} placeholder="(555) 123-4567" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Vet Name & Phone</label>
                <input name="vet_info" value={form.vet_info} onChange={handleChange} placeholder="Dr. Emily Park, Animal Care Clinic — (555) 987-6543" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Care Details</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Feeding Schedule</label>
                  <textarea name="feeding" value={form.feeding} onChange={handleChange} rows={2} placeholder="Twice daily — 1 cup kibble at 7am and 6pm" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Food Brand/Type</label>
                  <input name="food" value={form.food} onChange={handleChange} placeholder="Blue Buffalo Adult Dog Food" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Medications</label>
                <textarea name="medications" value={form.medications} onChange={handleChange} rows={2} placeholder="Apoquel 16mg — 1 tablet daily with breakfast for allergies; Heartworm prevention — monthly" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Medical Conditions</label>
                <textarea name="conditions" value={form.conditions} onChange={handleChange} rows={2} placeholder="Seasonal allergies (environmental), sensitive stomach — avoid chicken-based treats..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Behavioral Notes</label>
                  <textarea name="behavior" value={form.behavior} onChange={handleChange} rows={2} placeholder="Friendly with dogs; nervous around loud noises; loves belly rubs" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Grooming Needs</label>
                  <textarea name="grooming" value={form.grooming} onChange={handleChange} rows={2} placeholder="Brush 2-3x weekly; nail trim every 3 weeks; ear cleaning weekly" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Exercise Routine</label>
                  <textarea name="exercise" value={form.exercise} onChange={handleChange} rows={2} placeholder="Morning walk 30min, evening walk 20min; loves swimming at the lake" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Commands Known</label>
                  <textarea name="commands" value={form.commands} onChange={handleChange} rows={2} placeholder="Sit, stay, come, down, leave it, wait at door" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Sleep/Rest Spots</label>
                  <input name="sleep" value={form.sleep} onChange={handleChange} placeholder="Crate in living room with blanket" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Favorite Toys</label>
                  <input name="toys" value={form.toys} onChange={handleChange} placeholder="Squeaky tennis balls, Kong toy, rope tug" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Special Needs / Notes</label>
                <textarea name="special" value={form.special} onChange={handleChange} rows={2} placeholder="Car rides make her nauseous; prefers cool tile floors in summer..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Care Guide...
                </>
              ) : (
                <>✨ Generate Care Guide</>
              )}
            </button>

            {error && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
            )}
          </form>
        </div>

        <div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 min-h-[400px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Generated Care Guide</h2>
              {result && (
                <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-purple-400 transition-colors">📋 Copy</button>
              )}
            </div>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: result.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>').replace(/\n/g, '<br/>') }} />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <span className="text-4xl mb-3">🐶</span>
                <p className="text-sm text-center">Your generated care guide will appear here.<br/>Fill in the form and click Generate.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
