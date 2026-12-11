import React, { useState } from 'react';
import {
  Download,
  Smartphone,
  ShieldCheck,
  Package,
  HardDrive,
  Cpu,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  Search,
} from 'lucide-react';
import { apkReleases, projectsData } from '../data/profile';
import { ApkRelease, Project } from '../types/portfolio';

interface ApkDownloadsProps {
  onOpenDetails: (project: Project) => void;
}

const ApkReleaseCard: React.FC<{
  release: ApkRelease;
  isSingleLayout: boolean;
  onOpenDetails: (project: Project) => void;
}> = ({ release, isSingleLayout, onOpenDetails }) => {
  const [showInstallSteps, setShowInstallSteps] = useState(isSingleLayout);
  const [copiedLink, setCopiedLink] = useState(false);

  const linkedProject = release.projectId
    ? projectsData.find((p) => p.id === release.projectId)
    : undefined;

  const handleCopyDownloadLink = () => {
    const absoluteUrl = release.downloadUrl.startsWith('http')
      ? release.downloadUrl
      : `${window.location.origin}${release.downloadUrl}`;
    navigator.clipboard.writeText(absoluteUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  return (
    <article className="glass-panel rounded-2xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#0E1219] dark:bg-[#0E1219] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-md hover:border-[#55D6FF]/50 transition-all">
      <div className={isSingleLayout ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' : 'space-y-6'}>
        {/* Left / Main Info */}
        <div className={isSingleLayout ? 'lg:col-span-7 space-y-5' : 'space-y-5'}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div
                className="p-3 rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822] dark:bg-[#121822] bg-[#F1F5F9]"
                style={{ color: release.accentColor }}
              >
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A]">
                    {release.appName}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-[#55D6FF]/10 text-[#55D6FF] dark:text-[#55D6FF] text-[#0284C7] border border-[#55D6FF]/25">
                    {release.version}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#9BA5B5] dark:text-[#9BA5B5] text-[#475569] mt-0.5">
                  {release.tagline}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/25">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span>{release.releasedLabel}</span>
            </span>
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822]/70 dark:bg-[#121822]/70 bg-[#F8FAFC] space-y-1">
              <span className="flex items-center space-x-1 text-[10px] font-mono uppercase tracking-wider text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B]">
                <Package className="w-3 h-3 text-[#55D6FF]" />
                <span>Package</span>
              </span>
              <p className="text-xs font-mono font-medium text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A] truncate" title={release.packageId}>
                {release.packageId}
              </p>
            </div>

            <div className="p-3 rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822]/70 dark:bg-[#121822]/70 bg-[#F8FAFC] space-y-1">
              <span className="flex items-center space-x-1 text-[10px] font-mono uppercase tracking-wider text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B]">
                <HardDrive className="w-3 h-3 text-[#55D6FF]" />
                <span>APK Size</span>
              </span>
              <p className="text-xs font-mono font-medium text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A]">
                {release.fileSize}
              </p>
            </div>

            <div className="p-3 rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822]/70 dark:bg-[#121822]/70 bg-[#F8FAFC] space-y-1">
              <span className="flex items-center space-x-1 text-[10px] font-mono uppercase tracking-wider text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B]">
                <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                <span>Build</span>
              </span>
              <p className="text-xs font-mono font-medium text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A]">
                {release.buildType}
              </p>
            </div>

            <div className="p-3 rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822]/70 dark:bg-[#121822]/70 bg-[#F8FAFC] space-y-1">
              <span className="flex items-center space-x-1 text-[10px] font-mono uppercase tracking-wider text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B]">
                <Cpu className="w-3 h-3 text-[#7C6CFF]" />
                <span>ABIs</span>
              </span>
              <p className="text-xs font-mono font-medium text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A] truncate" title={release.architectures.join(', ')}>
                {release.architectures.length} Archs
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B]">
              Included in {release.version}
            </h4>
            <ul className="space-y-1.5">
              {release.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-2 text-xs sm:text-sm text-[#9BA5B5] dark:text-[#9BA5B5] text-[#475569]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Supported ABIs badges */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B] mr-1">
              Supported:
            </span>
            {release.architectures.map((abi) => (
              <span
                key={abi}
                className="px-2 py-0.5 rounded-md text-[11px] font-mono border border-[#202733] dark:border-[#202733] border-[#CBD5E1] bg-[#121822] dark:bg-[#121822] bg-[#F1F5F9] text-[#9BA5B5] dark:text-[#9BA5B5] text-[#334155]"
              >
                {abi}
              </span>
            ))}
          </div>
        </div>

        {/* Right / Install Steps & Actions */}
        <div
          className={
            isSingleLayout
              ? 'lg:col-span-5 rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822]/60 dark:bg-[#121822]/60 bg-[#F8FAFC] p-5 space-y-4'
              : 'rounded-xl border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#121822]/60 dark:bg-[#121822]/60 bg-[#F8FAFC] p-4 space-y-3'
          }
        >
          <button
            type="button"
            onClick={() => setShowInstallSteps((prev) => !prev)}
            className="w-full flex items-center justify-between text-left text-xs font-mono uppercase tracking-wider text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A]"
            aria-expanded={showInstallSteps}
          >
            <span>How to install & use</span>
            {showInstallSteps ? (
              <ChevronUp className="w-4 h-4 text-[#55D6FF]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#55D6FF]" />
            )}
          </button>

          {showInstallSteps && (
            <ol className="space-y-2.5 pt-1">
              {release.installSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-2.5 text-xs text-[#9BA5B5] dark:text-[#9BA5B5] text-[#475569] leading-relaxed"
                >
                  <span className="font-mono font-bold text-[#55D6FF] shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2.5">
            {release.isExternal ? (
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-[#55D6FF] text-[#07090D] hover:bg-[#55D6FF]/90 transition-all shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download {release.appName} APK</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            ) : (
              <a
                href={release.downloadUrl}
                download={release.fileName || true}
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-[#55D6FF] text-[#07090D] hover:bg-[#55D6FF]/90 transition-all shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download {release.appName} APK ({release.fileSize})</span>
              </a>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {linkedProject && (
                <button
                  type="button"
                  onClick={() => onOpenDetails(linkedProject)}
                  className="flex-1 inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#202733] dark:border-[#202733] border-[#CBD5E1] bg-[#0E1219] dark:bg-[#0E1219] bg-white text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A] hover:border-[#55D6FF]/50 transition-colors"
                >
                  <span>Project Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#55D6FF]" />
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyDownloadLink}
                className="inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border border-[#202733] dark:border-[#202733] border-[#CBD5E1] bg-[#0E1219] dark:bg-[#0E1219] bg-white text-[#9BA5B5] hover:text-[#55D6FF] hover:border-[#55D6FF]/50 transition-colors"
                title="Copy APK download link"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#10B981]">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const ApkDownloads: React.FC<ApkDownloadsProps> = ({ onOpenDetails }) => {
  const [query, setQuery] = useState('');

  if (apkReleases.length === 0) return null;

  const filteredReleases = apkReleases.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.appName.toLowerCase().includes(q) ||
      item.tagline.toLowerCase().includes(q) ||
      item.packageId.toLowerCase().includes(q)
    );
  });

  const isSingle = filteredReleases.length === 1;

  return (
    <section
      id="apk-downloads"
      className="motion-section py-16 sm:py-20 border-t border-[#202733] dark:border-[#202733] border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold tracking-wider uppercase text-[#55D6FF] dark:text-[#55D6FF] text-[#0284C7]">
              <span>Direct Android Downloads</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A] tracking-tight">
              Try the APKs on your device.
            </h2>
            <p className="text-sm text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B] max-w-2xl">
              Download signed Android release builds directly to test and use the applications, complete with version info, supported architectures, and install steps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {apkReleases.length > 2 && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#9BA5B5] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter APKs..."
                  aria-label="Filter APK releases"
                  className="pl-8 pr-3 py-1.5 rounded-lg text-xs border border-[#202733] dark:border-[#202733] border-[#E2E8F0] bg-[#0E1219] dark:bg-[#0E1219] bg-white text-[#F4F7FB] dark:text-[#F4F7FB] text-[#0F172A] placeholder-[#9BA5B5]/60 focus:outline-none focus:border-[#55D6FF]"
                />
              </div>
            )}

            <div className="flex items-center space-x-2 text-xs font-mono text-[#9BA5B5] dark:text-[#9BA5B5] text-[#64748B] bg-[#0E1219] dark:bg-[#0E1219] bg-white px-3 py-1.5 rounded-lg border border-[#202733] dark:border-[#202733] border-[#E2E8F0] w-fit">
              <Smartphone className="w-3.5 h-3.5 text-[#55D6FF]" />
              <span>
                {apkReleases.length} {apkReleases.length === 1 ? 'Android APK' : 'Android APKs'}
              </span>
            </div>
          </div>
        </div>

        {/* Flexible APK Grid: 1-col showcase for single release, 2-col for multiple */}
        <div className={`grid grid-cols-1 ${isSingle ? '' : 'lg:grid-cols-2'} gap-6 lg:gap-8`}>
          {filteredReleases.map((release) => (
            <ApkReleaseCard
              key={release.id}
              release={release}
              isSingleLayout={isSingle}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
