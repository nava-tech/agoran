import React from 'react';

const CommunityRulesPage: React.FC = () => {
  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Community Rules</h1>

      <div className="bg-white rounded-lg shadow p-6 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">1. Be Respectful</h2>
          <p className="text-gray-600">
            Treat all community members with respect. Harassment, hate speech, and personal attacks are not tolerated.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">2. No Spam</h2>
          <p className="text-gray-600">
            Do not post repetitive content, advertisements, or spam. Quality over quantity.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">3. Keep It Legal</h2>
          <p className="text-gray-600">
            Do not post illegal content or encourage illegal activities. This includes piracy, fraud, and other violations.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">4. No Misinformation</h2>
          <p className="text-gray-600">
            Share accurate information. Deliberately spreading false information undermines community trust.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">5. Report Issues</h2>
          <p className="text-gray-600">
            If you see content that violates these rules, report it to moderators. Help keep the community safe.
          </p>
        </section>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Violations of these rules may result in content removal, temporary suspension, or permanent ban from The Agora.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommunityRulesPage;
